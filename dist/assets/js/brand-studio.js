/*
 * BrandUp Brander Studio — deterministic, offline-first brand primitives.
 * No network access or AI claims. The Agent can consume the saved brand kit later.
 */
(function (global) {
  'use strict';

  const PALETTES = Object.freeze([
    { id: 'brandup', name: 'BrandUp', primary: '#123B70', secondary: '#F4CC43', accent: '#18A66A', background: '#F5F7FA', text: '#142A43' },
    { id: 'ocean', name: 'Ocean', primary: '#123D5A', secondary: '#E8BE55', accent: '#4A9CC4', background: '#F0F7FA', text: '#173348' },
    { id: 'grove', name: 'Grove', primary: '#285B48', secondary: '#E2C65C', accent: '#8DBB9D', background: '#F3F8F4', text: '#1D382D' },
    { id: 'terracotta', name: 'Terracotta', primary: '#8B4837', secondary: '#E6B65E', accent: '#6E8D84', background: '#FBF5EF', text: '#3B2A25' },
    { id: 'graphite', name: 'Graphite', primary: '#303B4A', secondary: '#E6BD45', accent: '#7C9BB7', background: '#F3F5F7', text: '#202A35' }
  ]);

  const DEFAULT_PROFILE = Object.freeze({
    name: 'Local Growth Studio',
    industry: 'Food & beverage',
    location: 'Algiers, Algeria',
    audience: 'Nearby professionals, students and regular customers',
    offer: 'Thoughtful coffee, brunch and a comfortable place to pause',
    positioning: 'A welcoming neighbourhood destination for a better everyday pause.',
    valueProposition: 'Good products, thoughtful service and a comfortable setting without unnecessary friction.',
    tagline: 'Make room for a better pause.',
    differentiation: 'A consistent experience, useful weekday offers and service that remembers regular customers.',
    palette: 'brandup',
    primary: '#123B70',
    secondary: '#F4CC43',
    accent: '#18A66A',
    background: '#F5F7FA',
    text: '#142A43',
    font: 'Manrope',
    logoStyle: 'wordmark',
    archetype: 'The Everyperson',
    tones: ['Warm', 'Clear', 'Confident'],
    voiceDescription: 'Helpful, welcoming and straightforward. Sound like a capable local business, not a loud advertisement.',
    say: 'Use specific benefits, clear prices and realistic promises.',
    avoid: 'Avoid exaggerated claims, pressure tactics and generic superlatives.'
  });

  const HEX = /^#[0-9a-f]{6}$/i;
  const FONTS = Object.freeze(['Manrope', 'DM Sans', 'Inter', 'Source Sans 3', 'Noto Sans Arabic']);
  const LOGO_STYLES = Object.freeze(['wordmark', 'symbol']);
  const safeHex = (value, fallback) => HEX.test(String(value || '')) ? String(value).toUpperCase() : fallback;
  const clean = (value, fallback = '', max = 240) => typeof value === 'string' ? value.trim().slice(0, max) : fallback;

  function normalizeProfile(input = {}) {
    const profile = { ...DEFAULT_PROFILE, ...(input && typeof input === 'object' ? input : {}) };
    const palette = PALETTES.find(item => item.id === profile.palette) || PALETTES[0];
    profile.name = clean(profile.name, DEFAULT_PROFILE.name, 80) || DEFAULT_PROFILE.name;
    for (const key of ['industry','location','audience','offer','positioning','valueProposition','tagline','differentiation','font','logoStyle','archetype','voiceDescription','say','avoid']) {
      profile[key] = clean(profile[key], DEFAULT_PROFILE[key], key === 'voiceDescription' || key === 'positioning' || key === 'valueProposition' || key === 'differentiation' ? 500 : 240);
    }
    for (const key of ['primary','secondary','accent','background','text']) profile[key] = safeHex(profile[key], palette[key]);
    profile.font = FONTS.includes(profile.font) ? profile.font : DEFAULT_PROFILE.font;
    profile.logoStyle = LOGO_STYLES.includes(profile.logoStyle) ? profile.logoStyle : DEFAULT_PROFILE.logoStyle;
    profile.archetype = profile.archetype || DEFAULT_PROFILE.archetype;
    profile.tones = Array.isArray(profile.tones) ? [...new Set(profile.tones.filter(item => typeof item === 'string').map(item => item.slice(0, 40)))].slice(0, 8) : [...DEFAULT_PROFILE.tones];
    return profile;
  }

  function luminance(hex) {
    const value = safeHex(hex, '#000000').slice(1);
    const rgb = [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16) / 255).map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }

  function contrastRatio(a, b) {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (values[0] + 0.05) / (values[1] + 0.05);
  }

  function escapeXml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);
  }

  function initials(name) {
    const words = String(name || 'B').trim().split(/\s+/).filter(Boolean);
    return (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toLocaleUpperCase().slice(0, 3);
  }

  function logoSvg(input = {}) {
    const p = normalizeProfile(input);
    const mark = initials(p.name);
    const isWordmark = p.logoStyle === 'wordmark';
    const markX = isWordmark ? 42 : 320;
    const markY = isWordmark ? 52 : 62;
    const textX = isWordmark ? 104 : 320;
    const textAnchor = isWordmark ? 'start' : 'middle';
    const fontSize = p.name.length > 22 ? 21 : p.name.length > 14 ? 25 : 30;
    const tagline = p.tagline ? `<text x="${textX}" y="${isWordmark ? 79 : 146}" text-anchor="${textAnchor}" font-family="Arial,sans-serif" font-size="11" fill="${p.text}" opacity=".78">${escapeXml(p.tagline)}</text>` : '';
    const logoNameY = isWordmark ? 52 : 113;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="180" viewBox="0 0 640 180" role="img" aria-label="${escapeXml(p.name)} logo"><rect width="640" height="180" rx="24" fill="${p.background}"/><rect x="${markX - 32}" y="${markY - 32}" width="64" height="64" rx="18" fill="${p.primary}"/><path d="M${markX - 18} ${markY + 18} L${markX - 18} ${markY - 17} L${markX} ${markY + 3} L${markX + 18} ${markY - 17} L${markX + 18} ${markY + 18}" fill="none" stroke="${p.secondary}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/><text x="${markX}" y="${markY + 6}" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">${escapeXml(mark)}</text><text x="${textX}" y="${logoNameY}" text-anchor="${textAnchor}" font-family="Arial,sans-serif" font-size="${fontSize}" font-weight="700" fill="${p.text}">${escapeXml(p.name)}</text>${tagline}</svg>`;
  }

  function brandKit(input = {}) {
    const profile = normalizeProfile(input);
    const ratios = {
      primaryOnBackground: Number(contrastRatio(profile.primary, profile.background).toFixed(2)),
      secondaryOnBackground: Number(contrastRatio(profile.secondary, profile.background).toFixed(2)),
      accentOnBackground: Number(contrastRatio(profile.accent, profile.background).toFixed(2)),
      textOnBackground: Number(contrastRatio(profile.text, profile.background).toFixed(2)),
      whiteOnPrimary: Number(contrastRatio('#FFFFFF', profile.primary).toFixed(2))
    };
    return {
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      brand: profile,
      accessibility: {
        ...ratios,
        wcagAA: ratios.textOnBackground >= 4.5 && ratios.whiteOnPrimary >= 4.5,
        note: 'Contrast is measured using WCAG relative luminance. Validate final text sizes and actual placements before publishing.'
      },
      assets: { logoSvg: logoSvg(profile) }
    };
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function brandGuideHtml(input = {}) {
    const p = normalizeProfile(input);
    const kit = brandKit(p);
    const swatches = ['primary', 'secondary', 'accent', 'background', 'text'].map(key =>
      `<article class="swatch"><span style="background:${p[key]}"></span><strong>${key}</strong><code>${p[key]}</code></article>`
    ).join('');
    const tones = p.tones.map(escapeHtml).join(' · ') || '—';
    const row = (label, value) => `<div class="row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || '—')}</strong></div>`;
    const contrastRows = Object.entries(kit.accessibility).filter(([key, value]) => typeof value === 'number').map(([key, value]) =>
      `<div class="row"><span>${escapeHtml(key.replace(/([A-Z])/g, ' $1'))}</span><strong>${value.toFixed(2)}:1 ${value >= 4.5 ? '· AA' : '· Review'}</strong></div>`
    ).join('');
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(p.name)} · Brand guide</title><style>
      :root{--primary:${p.primary};--secondary:${p.secondary};--accent:${p.accent};--background:${p.background};--text:${p.text};color-scheme:light}
      *{box-sizing:border-box}body{margin:0;padding:40px;background:#eef2f7;color:#172b43;font:15px/1.6 Inter,Arial,sans-serif}
      main{max-width:980px;margin:auto;background:#fff;border:1px solid #dbe3ed;border-radius:20px;overflow:hidden;box-shadow:0 16px 48px rgba(15,40,70,.08)}
      header{padding:36px;background:var(--primary);color:#fff}header p{margin:.4rem 0 0;color:rgba(255,255,255,.78)}h1{margin:0;font-size:32px;line-height:1.15}h2{margin:0 0 14px;font-size:18px;color:var(--primary)}section{padding:28px 34px;border-bottom:1px solid #e8edf3}section:last-child{border:0}.logo{max-width:100%;margin-top:24px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.row{display:flex;justify-content:space-between;gap:18px;padding:10px 0;border-bottom:1px solid #edf1f5}.row span{color:#63748a}.row strong{max-width:65%;text-align:right;white-space:pre-wrap}.swatches{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}.swatch{padding:10px;border:1px solid #e2e8f0;border-radius:10px}.swatch>span{display:block;height:72px;border-radius:7px}.swatch strong,.swatch code{display:block;margin-top:7px;font-size:12px}.swatch code{color:#64748b}.muted{color:#68788c}.footer{padding:20px 34px;background:#f7f9fc;color:#64748b;font-size:12px}
      @media(max-width:640px){body{padding:10px}header,section{padding:22px}.grid{grid-template-columns:1fr}.swatches{grid-template-columns:repeat(2,minmax(0,1fr))}.row{flex-direction:column;gap:2px}.row strong{max-width:100%;text-align:left}}
      @media print{body{padding:0;background:#fff}main{max-width:none;border:0;box-shadow:none;break-inside:avoid}header{-webkit-print-color-adjust:exact;print-color-adjust:exact}.swatch>span{print-color-adjust:exact}}
    </style></head><body><main><header><h1>${escapeHtml(p.name)}</h1><p>${escapeHtml(p.tagline)}</p><div class="logo">${kit.assets.logoSvg}</div></header>
      <section><h2>Brand foundation</h2><div class="grid">${row('Industry', p.industry)}${row('Market', p.location)}${row('Target audience', p.audience)}${row('Main offer', p.offer)}</div></section>
      <section><h2>Brand strategy</h2>${row('Positioning', p.positioning)}${row('Value proposition', p.valueProposition)}${row('Differentiator', p.differentiation)}</section>
      <section><h2>Visual identity</h2><div class="swatches">${swatches}</div>${row('Typography', p.font)}${row('Logo construction', p.logoStyle)}</section>
      <section><h2>Brand voice</h2>${row('Archetype', p.archetype)}${row('Voice attributes', tones)}${row('Voice description', p.voiceDescription)}${row('Prefer to say', p.say)}${row('Avoid saying', p.avoid)}</section>
      <section><h2>Accessibility checks</h2>${contrastRows}<p class="muted">${escapeHtml(kit.accessibility.note)}</p></section>
      <div class="footer">Generated locally by BrandUp Brander Studio. This guide is a working draft; validate brand claims, trademark availability and final artwork before commercial use.</div></main></body></html>`;
  }

  function applyPalette(input, paletteId) {
    const palette = PALETTES.find(item => item.id === paletteId);
    if (!palette) return normalizeProfile(input);
    const { id, name: paletteName, ...colors } = palette;
    return normalizeProfile({ ...input, ...colors, palette: id });
  }

  const api = Object.freeze({ PALETTES, DEFAULT_PROFILE, normalizeProfile, contrastRatio, logoSvg, brandKit, brandGuideHtml, applyPalette, initials });
  global.BrandUpBrandStudio = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
