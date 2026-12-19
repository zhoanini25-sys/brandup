"""Authoritative server-side integration catalogue and provider contracts."""
from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True, slots=True)
class IntegrationSpec:
    id: str
    name: str
    category: str
    setup: str
    capabilities: tuple[str, ...]
    required_credentials: tuple[str, ...] = ()
    optional_credentials: tuple[str, ...] = ()
    allowed_config: tuple[str, ...] = ()
    oauth_family: str | None = None
    scopes: tuple[str, ...] = ()
    description: str = ""
    account_required: bool = True


SPECS: dict[str, IntegrationSpec] = {
    "telegram": IntegrationSpec("telegram", "Telegram", "Messaging", "credentials", ("connection.test", "message.send", "document.send", "webhook.receive"), ("bot_token",), (), ("chat_id", "bot_username"), description="Bot API notifications, reports and approval callbacks."),
    "whatsapp": IntegrationSpec("whatsapp", "WhatsApp Business", "Messaging", "oauth_or_credentials", ("connection.test", "message.send", "webhook.receive"), (), ("access_token", "app_secret"), ("phone_number_id", "business_account_id", "graph_api_version", "recipient_allowlist"), "meta", ("whatsapp_business_management", "whatsapp_business_messaging", "business_management"), description="Official WhatsApp Business Cloud API messaging."),
    "meta-business": IntegrationSpec("meta-business", "Meta Business", "Social", "oauth_or_credentials", ("connection.test", "page.publish", "instagram.publish", "insights.read", "webhook.receive"), (), ("access_token", "app_secret"), ("page_id", "instagram_account_id", "graph_api_version"), "meta", ("pages_show_list", "pages_read_engagement", "pages_manage_posts", "read_insights", "instagram_basic", "instagram_content_publish", "instagram_manage_insights"), description="Facebook Pages and eligible Instagram professional-account workflows."),
    "google-business": IntegrationSpec("google-business", "Google Business Profile", "Google", "oauth", ("connection.test", "business.accounts.read", "business.locations.read", "business.posts.create", "business.reviews.read"), oauth_family="google", scopes=("https://www.googleapis.com/auth/business.manage",), description="Owned and authorized Business Profile locations."),
    "google-drive": IntegrationSpec("google-drive", "Google Drive", "Google", "oauth", ("connection.test", "drive.files.create", "drive.files.read"), oauth_family="google", scopes=("https://www.googleapis.com/auth/drive.file",), description="Create and read files explicitly shared with BrandUp."),
    "gmail": IntegrationSpec("gmail", "Gmail", "Google", "oauth", ("connection.test", "gmail.messages.send"), oauth_family="google", scopes=("https://www.googleapis.com/auth/gmail.send",), description="Send explicitly approved business email."),
    "calendar": IntegrationSpec("calendar", "Google Calendar", "Google", "oauth", ("connection.test", "calendar.events.create", "calendar.events.read"), oauth_family="google", scopes=("https://www.googleapis.com/auth/calendar.events",), description="Create and read campaign calendar events."),
    "google-sheets": IntegrationSpec("google-sheets", "Google Sheets", "Google", "oauth", ("connection.test", "sheets.values.append", "sheets.values.read"), allowed_config=("spreadsheet_id",), oauth_family="google", scopes=("https://www.googleapis.com/auth/spreadsheets",), description="Append and read authorized spreadsheet ranges."),
    "google-search-console": IntegrationSpec("google-search-console", "Google Search Console", "Google", "oauth", ("connection.test", "search_console.query"), oauth_family="google", scopes=("https://www.googleapis.com/auth/webmasters.readonly",), description="Read verified-site search performance metrics."),
    "youtube": IntegrationSpec("youtube", "YouTube Data API", "Social", "oauth", ("connection.test", "youtube.channel.read"), oauth_family="google", scopes=("https://www.googleapis.com/auth/youtube.readonly",), description="Read authorized channel and video metadata; publishing requires a separate verified workflow."),
    "openstreetmap": IntegrationSpec("openstreetmap", "OpenStreetMap Data", "Maps", "public", ("places.search", "geocode.search"), account_required=False, description="Public OSM/Overpass data with rate limits and attribution."),
    "bluesky": IntegrationSpec("bluesky", "Bluesky", "Social", "credentials", ("connection.test", "post.create"), ("identifier", "app_password"), (), (), description="Authenticated account posting via an application password."),
    "open-food-facts": IntegrationSpec("open-food-facts", "Open Food Facts", "Data", "public", ("products.search", "products.read"), account_required=False, description="Public food-product data; source attribution and quotas apply."),
    "world-bank": IntegrationSpec("world-bank", "World Bank Open Data", "Data", "public", ("indicators.read",), account_required=False, description="Public country and indicator datasets."),
    "gdelt": IntegrationSpec("gdelt", "GDELT News Monitor", "Monitoring", "public", ("news.search",), account_required=False, description="Public news metadata; results are signals, not verified facts."),
    "wikimedia-commons": IntegrationSpec("wikimedia-commons", "Wikimedia Commons", "Media", "public", ("media.search",), account_required=False, description="Public media metadata and licensing information."),
    "wordpress": IntegrationSpec("wordpress", "WordPress", "Publishing", "credentials", ("connection.test", "posts.create_draft", "posts.publish"), ("site_url", "username", "application_password"), (), (), description="WordPress REST API with application passwords; publishing remains approval-gated."),
    "rss": IntegrationSpec("rss", "RSS / Atom feeds", "Data", "public", ("feeds.preview", "feeds.read"), account_required=False, description="Curated, backend-fetched public feeds."),
    "webhooks": IntegrationSpec("webhooks", "Webhooks", "Automation", "credentials", ("connection.test", "webhook.deliver", "webhook.receive"), ("destination_url", "signing_secret"), (), ("event_types",), description="Signed outbound webhooks and authenticated inbound event intake."),
    "ollama": IntegrationSpec("ollama", "Ollama · Local AI", "AI", "credentials", ("connection.test", "models.list", "model.generate"), ("base_url",), (), (), description="Private-network local model gateway; only enabled for trusted local deployments."),
    "changedetection": IntegrationSpec("changedetection", "changedetection.io", "Monitoring", "credentials", ("connection.test", "watches.list", "watches.create"), ("base_url", "api_key"), (), (), description="Website change monitoring through its authenticated API or webhook events."),
    "nodered": IntegrationSpec("nodered", "Node-RED", "Automation", "credentials", ("connection.test", "flows.list", "flows.trigger"), ("base_url",), ("access_token",), ("trigger_path",), description="Trigger an explicitly configured Node-RED HTTP-in endpoint; never arbitrary flow IDs."),
    "umami": IntegrationSpec("umami", "Umami Analytics", "Analytics", "credentials", ("connection.test", "analytics.websites.read", "analytics.stats.read"), ("base_url", "username", "password"), (), ("website_id",), description="Read analytics data from an authorized Umami instance."),
}


READ_CAPABILITIES: dict[str, frozenset[str]] = {
    "google-business": frozenset({"business.accounts.read", "business.locations.read", "business.reviews.read"}),
    "meta-business": frozenset({"insights.read"}),
    "google-drive": frozenset({"drive.files.read"}),
    "calendar": frozenset({"calendar.events.read"}),
    "google-sheets": frozenset({"sheets.values.read"}),
    "google-search-console": frozenset({"search_console.query"}),
    "youtube": frozenset({"youtube.channel.read"}),
    "changedetection": frozenset({"watches.list"}),
    "nodered": frozenset({"flows.list"}),
    "umami": frozenset({"analytics.stats.read"}),
    "ollama": frozenset({"models.list", "model.generate"}),
}


LIVE_CAPABILITIES: dict[str, frozenset[str]] = {
    "google-business": frozenset({"business.posts.create"}),
    "telegram": frozenset({"message.send"}),
    "whatsapp": frozenset({"message.send"}),
    "meta-business": frozenset({"page.publish", "instagram.publish"}),
    "bluesky": frozenset({"post.create"}),
    "google-drive": frozenset({"drive.files.create"}),
    "gmail": frozenset({"gmail.messages.send"}),
    "calendar": frozenset({"calendar.events.create"}),
    "google-sheets": frozenset({"sheets.values.append"}),
    "wordpress": frozenset({"posts.create_draft", "posts.publish"}),
    "webhooks": frozenset({"webhook.deliver"}),
    "changedetection": frozenset({"watches.create"}),
    "nodered": frozenset({"flows.trigger"}),
}


def public_catalog() -> list[dict[str, Any]]:
    return [{
        "id": spec.id, "name": spec.name, "category": spec.category,
        "setup": spec.setup, "capabilities": list(spec.capabilities),
        "requiredCredentials": list(spec.required_credentials),
        "optionalCredentials": list(spec.optional_credentials),
        "configFields": list(spec.allowed_config), "oauthFamily": spec.oauth_family,
        "liveCapabilities": sorted(LIVE_CAPABILITIES.get(spec.id, frozenset())),
        "liveReadCapabilities": sorted(READ_CAPABILITIES.get(spec.id, frozenset())),
        "preparedCapabilities": sorted(set(spec.capabilities) - set(LIVE_CAPABILITIES.get(spec.id, frozenset())) - set(READ_CAPABILITIES.get(spec.id, frozenset()))),
        "requiredOAuthScopes": list(spec.scopes),
        "description": spec.description, "accountRequired": spec.account_required,
        "implementation": "public_source" if spec.setup == "public" else "adapter_ready_with_live_actions" if LIVE_CAPABILITIES.get(spec.id) else "adapter_ready_with_live_reads" if READ_CAPABILITIES.get(spec.id) else "connection_probe_only",
    } for spec in SPECS.values()]
