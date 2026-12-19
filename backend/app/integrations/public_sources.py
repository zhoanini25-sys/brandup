"""Bounded, keyless adapters for public third-party data sources.

Only fixed, reviewed upstream origins are called. User input is passed as
parameters or placed into controlled query templates, never treated as a URL.
"""
from __future__ import annotations

import re
from typing import Any
from urllib.parse import quote

from app.integrations.gateway import IntegrationFailure, IntegrationGateway, _check


async def search_public_source(
    gateway: IntegrationGateway,
    provider: str,
    *,
    query: str = "",
    latitude: float | None = None,
    longitude: float | None = None,
    radius_m: int = 1000,
    category: str = "restaurant",
    country_code: str = "",
    indicator: str = "",
    limit: int = 10,
) -> dict[str, Any]:
    limit = max(1, min(int(limit), 25))
    query = " ".join(query.split())[:160]
    headers = {"User-Agent": "BrandUp/0.3 (https://brandup.example; public-data integration)"}

    if provider == "openstreetmap":
        if latitude is None or longitude is None or not (-90 <= latitude <= 90) or not (-180 <= longitude <= 180):
            raise IntegrationFailure("PUBLIC_SOURCE_LOCATION_REQUIRED", "OpenStreetMap search requires valid latitude and longitude.")
        if category not in {"restaurant", "cafe", "hotel", "shop", "supermarket", "pharmacy", "bakery", "bank"}:
            raise IntegrationFailure("PUBLIC_SOURCE_FILTER_INVALID", "Choose a supported OpenStreetMap place category.")
        radius = max(100, min(int(radius_m), 5000))
        tag = {
            "restaurant": '"amenity"="restaurant"', "cafe": '"amenity"="cafe"',
            "hotel": '"tourism"="hotel"', "shop": '"shop"',
            "supermarket": '"shop"="supermarket"', "pharmacy": '"amenity"="pharmacy"',
            "bakery": '"shop"="bakery"', "bank": '"amenity"="bank"',
        }[category]
        clauses = "".join(
            f"{kind}(around:{radius},{latitude:.6f},{longitude:.6f})[{tag}];"
            for kind in ("node", "way", "relation")
        )
        overpass = f"[out:json][timeout:20];({clauses});out center tags {limit};"
        response = await gateway._request(
            "POST", "https://overpass-api.de/api/interpreter", content=overpass,
            headers={**headers, "Content-Type": "text/plain; charset=utf-8"},
            check_public_host=True,
        )
        data = _check(response)
        items = []
        for item in data.get("elements", [])[:limit]:
            tags = item.get("tags") or {}
            center = item.get("center") or {}
            lat = item.get("lat", center.get("lat"))
            lon = item.get("lon", center.get("lon"))
            if lat is None or lon is None:
                continue
            items.append({
                "id": f"{item.get('type', 'osm')}/{item.get('id', '')}",
                "name": str(tags.get("name", "Unnamed place"))[:200],
                "category": str(tags.get("amenity") or tags.get("shop") or tags.get("tourism") or category)[:80],
                "latitude": lat, "longitude": lon,
                "address": " ".join(str(tags.get(k, "")) for k in ("addr:housenumber", "addr:street", "addr:city")).strip()[:300],
                "source": "OpenStreetMap",
            })
        return {"provider": provider, "items": items, "attribution": "© OpenStreetMap contributors", "count": len(items)}

    if provider == "open-food-facts":
        if len(query) < 2:
            raise IntegrationFailure("PUBLIC_SOURCE_QUERY_REQUIRED", "Enter at least two characters to search product data.")
        response = await gateway._request(
            "GET", "https://world.openfoodfacts.org/cgi/search.pl",
            params={"search_terms": query, "search_simple": 1, "action": "process", "json": 1,
                    "page_size": limit, "fields": "code,product_name,brands,quantity,nutriscore_grade,image_front_url"},
            headers=headers, check_public_host=True,
        )
        data = _check(response)
        items = [{
            "id": str(item.get("code", "")), "name": str(item.get("product_name", ""))[:200],
            "brand": str(item.get("brands", ""))[:160], "quantity": str(item.get("quantity", ""))[:80],
            "nutritionGrade": str(item.get("nutriscore_grade", ""))[:4],
            "imageUrl": str(item.get("image_front_url", ""))[:1000],
        } for item in data.get("products", [])[:limit]]
        return {"provider": provider, "items": items, "count": len(items), "source": "Open Food Facts"}

    if provider == "world-bank":
        if not re.fullmatch(r"[A-Z]{2,3}", country_code) or not re.fullmatch(r"[A-Z0-9.]{3,40}", indicator):
            raise IntegrationFailure("PUBLIC_SOURCE_QUERY_INVALID", "World Bank requests require an ISO country code and indicator code (for example, DZA and NY.GDP.MKTP.CD).")
        response = await gateway._request(
            "GET", f"https://api.worldbank.org/v2/country/{quote(country_code, safe='')}/indicator/{quote(indicator, safe='')}",
            params={"format": "json", "per_page": limit, "date": "2000:2035"}, headers=headers, check_public_host=True,
        )
        data = _check(response)
        if not isinstance(data.get("items"), list) or len(data["items"]) < 2:
            raise IntegrationFailure("PUBLIC_SOURCE_RESPONSE_INVALID", "World Bank returned an unexpected indicator response.")
        metadata, records = data["items"][0], data["items"][1]
        items = [{
            "year": str(item.get("date", "")), "value": item.get("value"),
            "country": str((item.get("country") or {}).get("value", ""))[:120],
            "indicator": str((item.get("indicator") or {}).get("value", ""))[:200],
        } for item in records[:limit]]
        return {"provider": provider, "items": items, "count": len(items), "pages": metadata.get("pages", 1), "source": "World Bank Open Data"}

    if provider == "gdelt":
        if len(query) < 2:
            raise IntegrationFailure("PUBLIC_SOURCE_QUERY_REQUIRED", "Enter at least two characters to search news metadata.")
        response = await gateway._request(
            "GET", "https://api.gdeltproject.org/api/v2/doc/doc",
            params={"query": query, "mode": "ArtList", "format": "json", "maxrecords": limit, "sort": "DateDesc"},
            headers=headers, check_public_host=True,
        )
        data = _check(response)
        items = [{
            "title": str(item.get("title", ""))[:400], "url": str(item.get("url", ""))[:2000],
            "domain": str(item.get("domain", ""))[:200], "language": str(item.get("language", ""))[:20],
            "publishedAt": str(item.get("seendate", ""))[:30],
        } for item in data.get("articles", [])[:limit]]
        return {"provider": provider, "items": items, "count": len(items), "source": "GDELT", "caveat": "News metadata is a discovery signal, not a verified fact."}

    if provider == "wikimedia-commons":
        if len(query) < 2:
            raise IntegrationFailure("PUBLIC_SOURCE_QUERY_REQUIRED", "Enter at least two characters to search Wikimedia Commons.")
        response = await gateway._request(
            "GET", "https://commons.wikimedia.org/w/api.php",
            params={"action": "query", "generator": "search", "gsrsearch": query, "gsrnamespace": 6,
                    "gsrlimit": limit, "prop": "imageinfo", "iiprop": "url|extmetadata",
                    "iiurlwidth": 640, "format": "json", "origin": "*"},
            headers=headers, check_public_host=True,
        )
        data = _check(response)
        pages = ((data.get("query") or {}).get("pages") or {})
        items = []
        for item in list(pages.values())[:limit]:
            image_info = (item.get("imageinfo") or [{}])[0]
            metadata = image_info.get("extmetadata") or {}
            items.append({
                "title": str(item.get("title", ""))[:300],
                "url": str(image_info.get("thumburl") or image_info.get("url", ""))[:2000],
                "description": str((metadata.get("ImageDescription") or {}).get("value", ""))[:1000],
                "license": str((metadata.get("LicenseShortName") or {}).get("value", ""))[:100],
                "artist": str((metadata.get("Artist") or {}).get("value", ""))[:300],
            })
        return {"provider": provider, "items": items, "count": len(items), "source": "Wikimedia Commons", "attributionRequired": True}

    raise IntegrationFailure("PUBLIC_SOURCE_NOT_SUPPORTED", "This public data source does not have an active backend query adapter.")
