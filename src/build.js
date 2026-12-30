// Elisa Motors static site generator: car repair, garage services and truck & van body fabrication in Nairobi.
// Run: npm run build  →  outputs ./dist (Vercel builds this automatically on every push)
import { mkdir, writeFile, readFile, cp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { site } from './config.js';
import { addKeywordTags } from './keyword-tags.js';
import { buildGarage } from './garage.js';
import { requestFormHtml } from './request-form.js';
import { blogPosts, TOPICS, PHONE_TITLE } from './data/blog/index.js';
import { SERVICE_GROUPS } from './data/services.js';
import { brandOf, placeOf } from './data/keyword-pages.js';
import { workGallery, beforeAfter, workStrip, groupGallery, workSrc } from './work-photos.js';

const SRC = import.meta.dirname;
const OUT = join(SRC, '..', 'dist');
const today = new Date().toISOString().slice(0, 10);
const YEAR = new Date().getFullYear();

// ---------------------------------------------------------------- helpers
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => site.url + p;
const fit = (...opts) => opts.find((t) => t.length <= 65) || opts.at(-1);
const clip = (d, n = 160) => d.length <= n ? d : d.slice(0, d.lastIndexOf(' ', n - 1)).replace(/[,.:;]$/, '') + '…';
const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[()]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tel = site.phone.replace(/\s/g, '');
const gName = site.garage.name;

// Makes offered in the order form (the specialist makes are listed first by the form itself)
const MAKES = ['Toyota', 'Land Rover', 'Mercedes-Benz', 'BMW', 'Audi', 'Porsche', 'Nissan', 'Mazda', 'Honda', 'Subaru', 'Mitsubishi', 'Isuzu', 'Suzuki', 'Lexus', 'Volkswagen', 'Ford', 'Volvo', 'Jaguar', 'Hyundai', 'Kia', 'Mini', 'Daihatsu'];

// Garage images (assets/img/garage). Brand cards use the specialist photos; fabrication guides use the Elisa fabrication graphics.
const GIMG = (name, sm) => `/assets/img/garage/${name}${sm ? '-sm' : ''}.webp`;
const BRAND_IMG = { 'land-rover-range-rover-sport': 'range-rover', 'mercedes-benz-g-class': 'mercedes-benz', 'bmw-x5': 'bmw', 'audi-q7': 'audi', 'porsche-cayenne': 'porsche', 'toyota-land-cruiser-prado': 'toyota' };
const brandImg = (carSlug) => GIMG(`${BRAND_IMG[carSlug]}-specialist-garage-nairobi`);
const FAB_HEROES = ['elisa-fabrication-commercial-solutions', 'elisa-fabrication-fleet-showcase', 'elisa-fabrication-vehicle-showcase'];
const FAB_TOPICS = new Set(['Tipper bodies', 'Water bowsers & tankers', 'Exhauster & vacuum tanks', 'Box bodies & containers', 'Cattle, dropside & flatbed bodies', 'Bus, van & special bodies', 'Truck body fabrication']);
// Elisa Motors posters for accident, repair, service and garage guides; photos for hybrids and diagnostics
const TOPIC_IMG = { 'Heavy machinery': 'elisa-heavy-machinery', 'Truck repair': 'elisa-fabrication-commercial-solutions', 'Accident repair & bodywork': 'elisa-accident-repair', 'Hybrid cars': 'hybrid-car-service-nairobi', 'Diagnostics & auto electrical': 'car-diagnostics-nairobi',
  'Engine, gearbox & mechanical repair': 'elisa-garage-services', 'Car service & maintenance': 'elisa-car-care', 'Garages & workshops': 'elisa-garage-services' };
const hashOf = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
// Body fabrication guides filed under other topics: they also get the Elisa posters
const FAB_SLUGS = new Set(['isuzu-dmax-utility-service-body-kenya', 'single-cab-utility-service-body-on-isuzu-dmax-nairobi', 'commercial-fleet-body-maintenance-contracts-nairobi',
  'hydraulic-tipping-wet-kit-installation-on-scania-g460-kenya', 'scania-g460-fifth-wheel-installation-nairobi', 'scania-r450-wet-kit-installation-kenya',
  'hino-profia-wing-body-repair-kenya', 'isuzu-giga-wing-body-repair-nairobi', 'truck-sub-frame-repair-nairobi',
  'ashok-leyland-ecomet-1615-body-size', 'bei-ya-body-ya-canter-kenya', 'bei-ya-body-ya-canter-nairobi', 'bei-ya-body-ya-faw-1081-kenya', 'bei-ya-body-ya-isuzu-frr',
  'bei-ya-body-ya-isuzu-frr-kenya', 'bei-ya-body-ya-isuzu-npr-nairobi', 'bei-ya-body-ya-isuzu-nqr-kenya', 'bei-ya-body-ya-pickup-isuzu-dmax', 'bei-ya-body-ya-toyota-hilux-single-cab',
  'bei-ya-kutengeneza-body-ya-lorry-kenya', 'best-body-type-for-faw-1081-jk6-in-kenya', 'best-body-type-for-isuzu-frr-in-kenya', 'best-body-type-for-isuzu-nqr-in-kenya',
  'best-body-type-for-mitsubishi-canter-in-kenya', 'beverage-curtain-sider-body-on-isuzu-frr90n-nairobi', 'body-ya-chuma-ya-isuzu-nqr-nairobi', 'body-ya-chuma-ya-lorry-nairobi',
  'body-ya-mbao-ya-isuzu-frr-kenya', 'body-ya-mbao-ya-lorry-kenya', 'canter-fe85-body-length-and-width', 'cash-in-transit-armoured-body-on-isuzu-nqr-nairobi',
  'chequered-plate-truck-flooring-nairobi', 'eicher-pro-5016-single-axle-body-kenya', 'expedition-truck-camper-builders-nairobi', 'faw-j7-tractor-head-coupling-installation-nairobi',
  'faw-jh6-fifth-wheel-installation-nairobi', 'fundi-wa-body-ya-canter-industrial-area', 'fundi-wa-body-ya-fuso-fi-kenya', 'fundi-wa-body-ya-hino-nairobi',
  'fundi-wa-body-ya-isuzu-frr-nairobi', 'fundi-wa-body-ya-lorry-nairobi', 'fundi-wa-body-ya-tata-lorry-nairobi', 'fuso-fi-1217r-body-dimensions-kenya', 'fuso-fi-wheelbase-extension-kenya',
  'fuso-fz-4028-fifth-wheel-installation-nairobi', 'fuso-fz-4928-wet-kit-installation-kenya', 'heavy-haulage-fifth-wheel-installation-on-faw-jh6-nairobi', 'hino-500-body-length-and-payload-kenya',
  'hino-500-crane-truck-conversion-kenya', 'isuzu-elf-crane-mounting-nairobi', 'isuzu-frr-cesspool-emptier-price-nairobi', 'isuzu-frr-curtain-sider-body-nairobi',
  'isuzu-frr-rear-door-replacement-nairobi', 'isuzu-frr-sugarcane-transport-body-kenya', 'isuzu-fvm-maximum-body-length-kenya', 'isuzu-fvz-concrete-mixer-mounting-nairobi',
  'isuzu-giga-fifth-wheel-coupling-replacement-nairobi', 'isuzu-gxz-fifth-wheel-installation-kenya', 'isuzu-gxz-wet-kit-hydraulic-installation-nairobi', 'isuzu-npr-beverage-distribution-body-nairobi',
  'isuzu-npr-tail-lift-installation-kenya', 'isuzu-npr-wheelbase-and-body-size-kenya', 'isuzu-nps-overland-camper-body-nairobi', 'isuzu-nqr-wheelbase-extension-kenya', 'kuchomelea-body-ya-lorry',
  'legal-truck-dimensions-in-kenya', 'logbook-change-of-body-type-kenya', 'lorry-wheelbase-extension-nairobi', 'mafundi-wa-body-za-isuzu-mombasa-road',
  'maximum-legal-body-height-for-isuzu-nqr-kenya', 'maximum-legal-body-length-for-isuzu-frr-in-kenya', 'maximum-truck-height-and-width-in-kenya',
  'meat-transport-aluminium-body-on-mitsubishi-canter-kenya', 'mercedes-atego-overland-expedition-camper-nairobi', 'municipal-garbage-compactor-body-on-isuzu-fvr-nairobi',
  'ngo-vehicle-body-conversion-specialists-kenya', 'ntsa-tims-body-conversion-application', 'public-health-requirements-for-meat-transport-trucks-kenya',
  'self-loader-knuckle-crane-mounting-on-hino-500-kenya', 'sinotruk-h3-10-ton-body-price-nairobi', 'tata-lpt-1216-body-dimensions-kenya', 'truck-side-underrun-protection-bars-kenya',
  'ud-quester-cwe-body-dimensions-kenya', 'volvo-fmx-rock-dump-body-kenya', 'wing-body-truck-builders-kenya',
  // Truck painting & branding
  'fleet-branding-and-spray-painting-for-isuzu-npr-kenya', 'isuzu-frr-body-refurbishment-and-painting-kenya', 'lorry-spray-painting-in-nairobi',
  'truck-fleet-branding-and-painting-kenya', 'kupiga-rangi-isuzu-frr-nairobi', 'kupiga-rangi-lorry-nairobi']);
const heroOf = (p, sm = false) => GIMG(FAB_TOPICS.has(p.topic) || FAB_SLUGS.has(p.slug) ? FAB_HEROES[hashOf(p.slug) % FAB_HEROES.length] : TOPIC_IMG[p.topic] || 'car-mechanic-garage-nairobi', sm);
// Which order-form option a guide opens with
const FORM_FOR = { 'Accident repair & bodywork': 'accident', 'Hybrid cars': 'hybrid', 'Diagnostics & auto electrical': 'diagnostics', 'Car service & maintenance': 'service', 'Engine, gearbox & mechanical repair': 'repair', 'Garages & workshops': 'repair' };
const formFor = (p) => (FAB_TOPICS.has(p.topic) ? 'fabrication' : FORM_FOR[p.topic] || 'repair');

const posts = blogPosts({ site, YEAR }).sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
const topicPosts = (t) => posts.filter((p) => p.topic === t);

// ---------------------------------------------------------------- icons
const I = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7c1.7.9 3.7 1.4 5.7 1.4 6.5 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17H3v-5l2-5h14l2 5v5h-2M7 17h10"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#0e2a3a"/><path d="M13 11h14M13 20h10M13 29h14M13 11v18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="29" cy="20" r="3" fill="#e0561a"/></svg>',
};

// ---------------------------------------------------------------- layout
const sitemap = [];
const navLinks = [['/garage/', 'Garage'], ['/garage/body-fabrication/', 'Body Fabrication'], ['/garage/accident-repair/', 'Accident Repair'], ['/blog/', 'Guides'], ['/contact/', 'Contact']];
// Every guide belongs to one services group; each group has a hub page (/services/<id>/) listing all its pages
const isFabPost = (p) => FAB_TOPICS.has(p.topic) || FAB_SLUGS.has(p.slug);
const PAINT = /paint|spray|respray|rangi|wrap|branding|tint|sandblast/;
const MODIFY = /modif|conversion|body kit|ceramic|detailing|tail lift|crane|alloy|rims|headlight|upholster|camera|tuning|car wash|lift kit|ppf/;
function groupIdOf(p) {
  const k = p.keyword.toLowerCase();
  const own = SERVICE_GROUPS.find((g) => g.pages.some(([s]) => s === p.slug));
  if (own) return own.id;
  if (p.topic === 'Heavy machinery') return 'heavy';
  if (p.topic === 'Truck repair') return 'trucks';
  if (isFabPost(p)) return /\b(in|along)\s+(?!kenya\b)[a-z]/.test(k) && /body build|fabricat/.test(k) ? 'towns' : 'fabrication';
  if (PAINT.test(k)) return 'painting';
  if (p.topic === 'Accident repair & bodywork') return 'accident';
  if (MODIFY.test(k)) return 'modification';
  if (/\b(truck|trucks|lorry|trailer|axle|chassis|tipper|mixer|crane|fifth wheel|wet kit|tanker|bowser|body|bodies|payload|wheelbase)\b/.test(k)) return 'fabrication';
  if (brandOf(k)) return 'brands';
  if (placeOf(k) || p.topic === 'Garages & workshops') return 'garages';
  return 'repair';
}
const groupPosts = Object.fromEntries(SERVICE_GROUPS.map((g) => [g.id, []]));
for (const p of posts) groupPosts[groupIdOf(p)].push(p);
for (const g of SERVICE_GROUPS) groupPosts[g.id].sort((a, b) => a.h1.localeCompare(b.h1));
const featured = (g) => [...g.pages.map(([s, l]) => [`/blog/${s}/`, l]), ...(g.links || [])];
const link = ([h, l]) => `<a href="${h}">${esc(l)}</a>`;
const allLink = (g) => `<a class="mega-all" href="${g.hub}">All ${groupPosts[g.id].length} ${esc(g.name.toLowerCase())} pages →</a>`;
const megaMenu = `<div class="mega"><button class="mega-btn" type="button" aria-expanded="false" aria-haspopup="true">Services <span aria-hidden="true">▾</span></button>
  <div class="mega-panel">${SERVICE_GROUPS.map((g) => `<div class="mega-col"><a class="mega-h" href="${g.hub}">${esc(g.name)}</a>${featured(g).slice(0, 6).map(link).join('')}${allLink(g)}</div>`).join('')}</div></div>`;
const drawerServices = SERVICE_GROUPS.map((g) => `<details class="drawer-group"><summary>${esc(g.name)}</summary>${featured(g).slice(0, 8).map(link).join('')}${allLink(g)}</details>`).join('');
const BUILD = Date.now().toString(36);
const business = {
  '@context': 'https://schema.org', '@type': ['AutoRepair', 'LocalBusiness'], '@id': abs('/#business'), name: site.name, alternateName: gName, url: site.url,
  description: 'Car repair, garage services and truck, lorry and van body fabrication in Nairobi, Kenya.', logo: abs('/assets/img/logo.png'), image: abs(GIMG('car-mechanic-garage-nairobi')),
  telephone: site.phone, email: site.email, address: { '@type': 'PostalAddress', ...(site.garage.address ? { streetAddress: site.garage.address } : {}), addressLocality: 'Nairobi', addressCountry: 'KE' },
  ...(site.garage.mapsUrl ? { hasMap: site.garage.mapsUrl } : {}), areaServed: { '@type': 'Country', name: 'Kenya' }, openingHours: 'Mo-Sa 08:00-18:00', sameAs: Object.values(site.social).filter(Boolean),
};

function layout({ path, title, description, body, jsonld = [], image, bar = 'global', noindex = false, priority = 0.6, preload, images = [] }) {
  if (!noindex) sitemap.push({ path, priority, images });
  const ogImg = abs(image || GIMG('car-mechanic-garage-nairobi'));
  const ld = [business, ...jsonld].map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n');
  const cur = (p) => (path === p || (p !== '/' && p !== '/garage/' && path.startsWith(p)) ? ' aria-current="page"' : '');
  const waGeneral = waLink(`Hi, I would like to book my car in at ${gName}.`);
  const [barHref, barText] = path === '/' ? ['#order-form', 'Book now'] : ['/garage/book/', 'Book now'];
  return `<!doctype html>
<html lang="en-KE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description = clip(description))}">
${noindex ? '' : '<!--KW_META-->'}
<link rel="canonical" href="${abs(path)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#0e2a3a">
${site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">` : ''}${site.bingVerification ? `<meta name="msvalidate.01" content="${esc(site.bingVerification)}">` : ''}
<meta name="geo.region" content="KE"><meta name="geo.placename" content="Nairobi">
<link rel="alternate" hreflang="en-KE" href="${abs(path)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${site.name}"><meta property="og:locale" content="en_KE">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(path)}"><meta property="og:image" content="${ogImg}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${ogImg}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/img/logo.png"><link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
${preload ? `<link rel="preload" as="image" href="${preload}" fetchpriority="high">` : ''}
<link rel="stylesheet" href="/assets/css/style.css?v=${BUILD}">
${ld}
</head>
<body class="has-bar bar-${bar}">
<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap"><span>Car repair · Garage services <span class="hide-sm">· Truck &amp; van body fabrication · Nairobi</span></span><span><a href="tel:${tel}">${site.phone}</a></span></div></div>
<header class="site"><div class="wrap">
  <a class="logo" href="/" aria-label="${site.name} Garage and Body Fabrication, home">${I.logo}<span>${site.name}<small>Garage &amp; Body Fabrication</small></span></a>
  <nav class="main" aria-label="Main">${megaMenu}${navLinks.map(([h, t]) => `<a href="${h}"${cur(h)}>${t}</a>`).join('')}</nav>
  <a class="btn btn-primary header-cta" href="/garage/book/">Book Now</a>
  <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer" data-open-drawer>${I.menu}</button>
</div></header>
<div class="drawer" id="drawer" aria-hidden="true"><div class="drawer-bg" data-close-drawer></div><nav class="drawer-panel" aria-label="Mobile">
  <button class="icon-btn drawer-close" type="button" aria-label="Close menu" data-close-drawer>${I.close}</button>
  <a href="/">Home</a><a href="/garage/">Garage services</a><a href="/garage/book/">Book a service or repair</a>
  <div class="label">Our services</div>${drawerServices}
  <div class="label">Garage</div><a href="/garage/car-repair/">Car repair</a><a href="/garage/car-service/">Car service</a><a href="/garage/accident-repair/">Accident repair</a><a href="/garage/car-diagnostics/">Diagnostics &amp; electrical</a><a href="/garage/hybrid-car-service/">Hybrid cars</a><a href="/garage/car-inspection/">Check-ups &amp; inspections</a><a href="/garage/body-fabrication/">Truck &amp; van body fabrication</a>
  <div class="label">Specialists</div><a href="/garage/range-rover-specialist/">Range Rover &amp; Land Rover</a><a href="/garage/mercedes-benz-specialist/">Mercedes-Benz</a><a href="/garage/bmw-specialist/">BMW</a><a href="/garage/audi-specialist/">Audi</a><a href="/garage/porsche-specialist/">Porsche</a><a href="/garage/toyota-specialist/">Toyota</a>
  <div class="label">Help</div><a href="/blog/">Guides</a><a href="/contact/">Contact us</a><a href="/about/">About Elisa Motors</a>
  <a class="btn btn-wa" href="${waGeneral}" target="_blank" rel="noopener" style="margin-top:14px">${I.wa} Chat on WhatsApp</a>
</nav></div>
<main id="main">
${body}
${noindex ? '' : '<!--KW_TAGS-->'}
</main>
<footer class="site"><div class="wrap">
  <div class="foot-grid">
    <div class="foot-brand"><a class="logo" href="/">${I.logo}<span>${site.name}<small>Garage &amp; Body Fabrication</small></span></a>
      <p>${site.name} is a car repair garage and truck body fabrication workshop in Nairobi. We service and repair cars, fix accident damage, and build and repair bodies for vans, trucks and lorries, with honest quotes before any work starts.</p>
      <p>📞 <a href="tel:${tel}">${site.phone}</a><br>✉️ <a href="mailto:${site.email}">${site.email}</a><br>📍 ${esc(site.garage.address || site.address)}<br>🕘 ${site.hours}</p></div>
    <div><h4>Garage services</h4><ul><li><a href="/garage/">Car garage in Nairobi</a></li><li><a href="/garage/car-repair/">Car repair</a></li><li><a href="/garage/car-service/">Car service</a></li><li><a href="/garage/accident-repair/">Accident repair</a></li><li><a href="/garage/car-diagnostics/">Diagnostics &amp; electrical</a></li><li><a href="/garage/hybrid-car-service/">Hybrid cars</a></li><li><a href="/garage/car-inspection/">Check-ups &amp; inspections</a></li><li><a href="/garage/book/">Order form</a></li></ul></div>
    <div><h4>Body fabrication</h4><ul><li><a href="/garage/body-fabrication/">Truck &amp; van body fabrication</a></li>${TOPICS.filter(([t]) => FAB_TOPICS.has(t)).map(([t]) => `<li><a href="/blog/#${slugify(t)}">${esc(t)}</a></li>`).join('')}</ul></div>
    <div><h4>Specialists</h4><ul><li><a href="/garage/range-rover-specialist/">Range Rover &amp; Land Rover</a></li><li><a href="/garage/mercedes-benz-specialist/">Mercedes-Benz</a></li><li><a href="/garage/bmw-specialist/">BMW</a></li><li><a href="/garage/audi-specialist/">Audi</a></li><li><a href="/garage/porsche-specialist/">Porsche</a></li><li><a href="/garage/toyota-specialist/">Toyota</a></li></ul></div>
    <div><h4>Elisa Motors</h4><ul><li><a href="/blog/">Guides</a></li><li><a href="/about/">About us</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy/">Privacy</a></li><li><a href="/credits/">Image credits</a></li><li><a href="/sitemap/">Sitemap</a></li></ul></div>
  </div>
  <div class="foot-services">${SERVICE_GROUPS.map((g) => `<div><h4><a href="${g.hub}">${esc(g.name)}</a></h4><ul>${featured(g).slice(0, 6).map((x) => `<li>${link(x)}</li>`).join('')}<li>${allLink(g)}</li></ul></div>`).join('')}</div>
  <div class="foot-legal"><span>© ${YEAR} ${site.name}. All rights reserved.</span><span>Quotes are confirmed in writing after we inspect your vehicle.</span></div>
</div></footer>
${bar === 'global' ? `<div class="action-bar global"><a class="btn btn-primary" href="${barHref}">${I.car} ${barText}</a></div>` : ''}
<a class="import-float" href="${barHref}">${I.car} ${barText}</a>
<script>window.EM=${JSON.stringify({ wa: site.whatsapp, name: site.name, url: site.url })}</script>
<script src="/assets/js/app.js?v=${BUILD}" defer></script>
</body>
</html>`;
}

const crumbs = (items) => {
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })) };
  const html = `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([n, p], i) => i < items.length - 1 ? `<a href="${p}">${esc(n)}</a><span aria-hidden="true">›</span>` : `<span aria-current="page">${esc(n)}</span>`).join('')}</nav>`;
  return { html, ld };
};
const faqLd = (qa) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
const faqHtml = (qa) => `<div class="faq">${qa.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div>${a}</div></details>`).join('')}</div>`;

// ---------------------------------------------------------------- components
const wordCount = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const readMin = (p) => Math.ceil(wordCount(p.html) / 220);
const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const postCard = (p) => `<article class="car-card post-card">
  <div class="ph"><img src="${heroOf(p, true)}" alt="${esc(`${p.h1}: ${p.topic.toLowerCase()} guide by ${site.name}`)}" title="${esc(p.h1)}" width="600" height="400" loading="lazy" decoding="async"></div>
  <div class="body"><span class="make">${esc(p.topic)} · ${readMin(p)} min read</span><h3><a href="/blog/${p.slug}/">${esc(p.h1)}</a></h3><p class="small muted" style="margin:0">${esc(p.excerpt)}</p></div>
</article>`;
const postGrid = (list) => `<div class="car-grid">${list.map(postCard).join('')}</div>`;
const ctaBand = (h = 'Need a repair, service or new truck body?', p = 'Tell us your vehicle and what you need. We reply on WhatsApp with a clear quote, and no payment is needed to book.') => `
<section class="block"><div class="wrap"><div class="cta-band"><div><h2>${h}</h2><p>${p}</p></div>
<div class="btns"><a class="btn btn-light" href="/garage/book/">Book now</a><a class="btn btn-wa" href="${waLink(`Hi, I would like a quote from ${gName}.`)}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a></div></div></div></section>`;
const contactBox = `<div class="order-box" style="position:sticky;top:84px">
      <h3 style="margin:0">Prefer to talk?</h3>
      <p class="muted" style="margin:0">Call or WhatsApp us. ${esc(site.garage.hours)}.</p>
      <a class="btn btn-wa btn-block" href="${waLink(`Hi, I would like to book my vehicle in at ${gName}.`)}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a>
      <a class="btn btn-ghost btn-block" href="tel:${tel}">Call ${site.phone}</a>
      <table class="spec kv"><tbody><tr><th>Garage</th><td>${esc(site.garage.address || site.garage.area)}</td></tr><tr><th>Hours</th><td>${esc(site.garage.hours)}</td></tr></tbody></table>
    </div>`;

// ---------------------------------------------------------------- pages
const pages = [];
const add = (path, html) => pages.push({ path, html });

// GARAGE: hub, service pages, specialist pages and the order form
const garage = buildGarage({ site, YEAR, I, esc, waLink, abs, add, layout, crumbs, faqHtml, faqLd, MAKES, carImg: brandImg });

// HOME
{
  const heroImg = garage.img('hero');
  const homeFaq = [
    ['Where is your garage in Nairobi and when is it open?', `${gName} is in ${esc(site.garage.address || site.garage.area)}. We are open ${esc(site.garage.hours)}. Book a slot on this page or WhatsApp us on ${site.phone} and we will confirm your appointment and send directions.`],
    ['Do you build truck, lorry and van bodies?', `Yes. We build box, dropside, flatbed, high-side, cattle and tipper bodies for trucks and lorries, plus shelving and partitions for vans, and we repair and modify existing bodies. See <a href="/garage/body-fabrication/">truck and van body fabrication</a>.`],
    ['Do you give a quote before starting any repair?', 'Yes. We diagnose the fault first, explain what needs fixing and agree the price with you before any work starts. No surprise bills, and we show you the old parts on request.'],
    ['Can I pay for accident repairs through my insurance?', site.garage.insurers.length ? `Yes. We are approved by ${site.garage.insurers.join(', ')}. Tell us your insurer when you send the request and we prepare the estimate and photos your claim needs. You can also pay cash.` : 'Yes. Tell us your insurer when you request the repair and we prepare the estimate and photos your claim needs. Cash payments are welcome too.'],
    ['Do you service hybrid and luxury cars?', 'Yes. We service and repair hybrids such as the Toyota Aqua, Prius and Honda Fit Hybrid, and we specialise in Range Rover, Mercedes-Benz, BMW, Audi, Porsche and Toyota.'],
    ['How do I book a service, repair or body build?', `Use the order form on this page, call ${site.phone} or WhatsApp us. Tell us your vehicle, what you need and your preferred date, and we will confirm.`],
  ];
  const fabGuides = posts.filter((p) => FAB_TOPICS.has(p.topic)).slice(0, 3);
  const garageGuides = posts.filter((p) => !FAB_TOPICS.has(p.topic)).slice(0, 3);
  const body = `
<section class="hero hero-garage">
  <img class="hero-img" src="${heroImg}" alt="Mechanics repairing a car at ${gName}, Nairobi" title="Car repair garage and truck body fabrication in Nairobi" width="1200" height="800" fetchpriority="high">
  <div class="wrap">
    <span class="eyebrow">Truck body fabrication · Car repair · Garage services</span>
    <h1>Truck body fabricators &amp; car repair garage in Nairobi</h1>
    <p class="lede">We build and repair bodies for trucks, lorries and vans, and we service and repair cars: engine and gearbox work, diagnostics, accident repair, hybrids and routine servicing. Our mechanics specialise in Range Rover, Mercedes-Benz, BMW, Audi, Porsche and Toyota.</p>
    <div class="hero-ctas"><a class="btn btn-primary" href="#order-form">Book a service or repair</a><a class="btn btn-light" href="/garage/body-fabrication/">Truck body fabrication</a><a class="btn btn-wa" href="${waLink(`Hi, I would like a quote from ${gName}.`)}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a></div>
    <div class="trust">
      ${['Box, dropside, flatbed, cattle &amp; tipper bodies', 'Car servicing, repairs &amp; diagnostics for all makes', 'Accident repair: insurance claims or cash', 'Range Rover, Mercedes, BMW, Audi, Porsche &amp; Toyota specialists', 'Honest quotes before any work starts'].map((t) => `<div>${I.check}<span>${t}</span></div>`).join('')}
    </div>
  </div>
</section>

<section class="block work-block"><div class="wrap">
  <div class="section-head"><div><h2>Our work: recent jobs from our Nairobi workshop</h2><p>Real photos of cars, trucks and bodies we have repaired and built. Number plates are blurred to protect our customers.</p></div><a class="link-arrow" href="/garage/accident-repair/">Accident repair →</a></div>
  <div class="ba-grid">${beforeAfter('mazda-cx8-accident-repair-before', 'mazda-cx8-accident-repair-after', 'Mazda CX-8 accident repair')}${beforeAfter('toyota-harrier-accident-repair-before', 'toyota-harrier-accident-repair-after', 'Toyota Harrier accident repair')}</div>
  <h3 class="work-sub">Truck body fabrication and truck repair</h3>
  ${workGallery(['truck-box-body-fabrication-nairobi', 'canter-cage-body-kenya', 'cage-truck-bodies-fabrication', 'recovery-flatbed-body-fabrication', 'steel-truck-body-welding', 'isuzu-frr-truck-repair-nairobi', 'staff-bus-front-rebuild', 'isuzu-chassis-body-mounting'])}
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>Truck, lorry and van body fabrication</h2><p>We build and repair bodies for vans, pickups, trucks and lorries, designed around the load you carry and the vehicle you drive.</p></div><a class="link-arrow" href="/garage/body-fabrication/">Body fabrication details →</a></div>
  <div class="two-col">
    <div class="prose">
      <p>Need a box body for deliveries, a dropside for building materials, a high-side for grain or a tipper for site work? We fabricate bodies to match your vehicle's payload and how you load it. We agree the size, material and features with you before we start, then give you a clear quote and timeline.</p>
      <ul class="feature-list">${['Box (closed) bodies for goods and deliveries', 'Dropside and flatbed bodies', 'High-side bodies for bulk loads', 'Cattle and livestock bodies', 'Tipper bodies', 'Van shelving, racks and partitions', 'Pickup canopies and carriers', 'Repairs and modifications to existing bodies'].map((x) => `<li>${I.check}<span>${x}</span></li>`).join('')}</ul>
      <p>We fabricate for light and medium trucks such as the Isuzu NKR, NPR and FRR, Mitsubishi Fuso Canter, Toyota Dyna, Hino and FAW, and for vans and pickups such as the Toyota Hiace, Nissan NV350, Probox and Hilux.</p>
      <p><a class="btn btn-primary" href="/garage/book/?service=fabrication">Order a body</a></p>
    </div>
    <div>
      <figure class="garage-photo"><img src="${GIMG('elisa-fabrication-commercial-solutions')}" alt="Commercial truck body fabrication by Elisa Motors in Nairobi" title="Truck body fabrication Nairobi" width="1200" height="800" loading="lazy"></figure>
      <figure class="garage-photo"><img src="${workSrc('truck-bodies-workshop-nairobi')}" alt="Truck bodies under construction in the Elisa Motors fabrication yard, Nairobi" title="Truck body fabrication yard, Nairobi" width="1200" height="900" loading="lazy"></figure>
    </div>
  </div>
</div></section>

<section class="block alt"><div class="wrap">
  <div class="section-head"><div><h2>Garage services</h2><p>From routine servicing, repairs and diagnostics to accident repair, hybrid care and body fabrication. Choose a service to see what is included and book a slot.</p></div><a class="link-arrow" href="/garage/">All garage services →</a></div>
  <div class="svc-grid svc-grid-home">${garage.SERVICES.map((x) => `<a class="svc-card" href="/garage/${x.slug}/">${x.img ? `<img src="${garage.img(x.img, true)}" alt="${esc(`${x.short} in Nairobi`)}" title="${esc(`${x.short} in Nairobi`)}" width="600" height="400" loading="lazy">` : `<span class="svc-ic" aria-hidden="true">${x.icon}</span>`}<b>${x.short}</b><span>${x.blurb}</span></a>`).join('')}</div>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>Specialist car repair for luxury cars and Toyota</h2><p>Servicing, diagnostics, mechanical repairs and accident work by mechanics who work on these makes every day.</p></div><a class="link-arrow" href="/garage/">Visit the garage →</a></div>
  <div class="brand-grid">${garage.BRAND_PAGES.map((b) => `<a class="brand-card" href="/garage/${b.slug}/"><img src="${b.img.replace('.webp', '-sm.webp')}" alt="${esc(`${b.name} specialist garage Nairobi`)}" title="${esc(`${b.name} specialist garage Nairobi`)}" width="600" height="400" loading="lazy"><b>${esc(b.name)}</b><span>Service &amp; repair</span></a>`).join('')}</div>
</div></section>

<section class="block alt"><div class="wrap">
  <div class="section-head"><div><h2>Car repair and servicing in Nairobi</h2><p>From a minor service to an engine overhaul, we diagnose first, explain the problem and agree the price before any work starts.</p></div><a class="link-arrow" href="/garage/car-repair/">See all repairs →</a></div>
  <div class="two-col">
    <div class="prose">
      <p>Elisa Motors Garage is a full-service car repair workshop in Nairobi. We service and repair Japanese, German and British cars every day: Toyota, Nissan, Subaru, Mazda and Honda, plus Range Rover, Mercedes-Benz, BMW, Audi, Porsche and Volkswagen.</p>
      <h3>Engine, gearbox, suspension and brake repairs</h3>
      <p>We handle engine repairs and overhauls, timing belts and chains, head gaskets and oil leaks, turbocharger and injector faults, automatic and CVT gearbox servicing, clutch replacement, shock absorbers, bushings, wheel bearings, steering racks, brake pads, discs and ABS faults.</p>
      <h3>Diagnostics, auto electrical and hybrid cars</h3>
      <p>Our computerised diagnostics scan every control module, so a check-engine, ABS, airbag or gearbox warning light is traced to the real fault. We also test batteries and alternators, trace wiring faults and service Toyota, Honda and Nissan hybrids.</p>
      <h3>Accident repair, panel beating and spray painting</h3>
      <p>After a collision we inspect the body, chassis alignment and the mechanical damage underneath, then repair, colour-match and paint, working with insurers or cash customers.</p>
    </div>
    <div>
      <figure class="garage-photo"><img src="${garage.img('repair', true)}" alt="Mechanic repairing a car engine at a garage in Nairobi" title="Car engine repair Nairobi" width="600" height="400" loading="lazy"></figure>
      <figure class="garage-photo"><img src="${garage.img('accident', true)}" alt="Accident damaged car for repair in Nairobi" title="Accident repair Nairobi" width="600" height="400" loading="lazy"></figure>
    </div>
  </div>
</div></section>

<section class="block" id="order-form"><div class="wrap">
  <div class="section-head"><div><h2>Order form: book a service, repair, accident repair or body build</h2><p>Choose what you need and send it straight to our WhatsApp. Add photos for accident repairs and tell us if your insurer is paying.</p></div></div>
  <div class="two-col">
    <div class="wizard">${requestFormHtml({ makes: MAKES, I, service: 'fabrication' })}</div>
    <aside>${contactBox}</aside>
  </div>
</div></section>

<section class="block alt"><div class="wrap">
  <div class="section-head"><div><h2>Body fabrication and car repair guides</h2><p>Practical guides from our workshop.</p></div><a class="link-arrow" href="/blog/">All guides →</a></div>
  ${postGrid([...fabGuides, ...garageGuides])}
</div></section>

${ctaBand()}

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>Frequently asked questions</h2></div></div>
  ${faqHtml(homeFaq)}
</div></section>`;
  add('/', layout({ path: '/', title: fit('Truck Body Fabricators & Car Repair Garage in Nairobi | Elisa Motors', 'Truck Body Fabricators & Car Repair Garage Nairobi'), description: `${site.name}: truck, lorry and van body fabrication, car repair, servicing, diagnostics and accident repair in Nairobi. Range Rover, Mercedes, BMW, Audi, Porsche and Toyota specialists.`, body, priority: 1.0, preload: heroImg,
    jsonld: [faqLd(homeFaq), { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url }] }));
}

// BLOG: index grouped by topic, then one page per guide
{
  const cr = crumbs([['Home', '/'], ['Guides', '/blog/']]);
  const used = TOPICS.map(([t]) => t).filter((t) => topicPosts(t).length);
  const body = `<div class="wrap">${cr.html}
<header class="page-head"><h1>Truck body fabrication &amp; car repair guides</h1><p>${posts.length} guides from ${site.name} in Nairobi: truck, lorry and van body fabrication, car repair, servicing, diagnostics, accident repair and hybrid cars.</p></header>
<nav class="chips" aria-label="Guide topics" style="margin-bottom:8px">${used.map((t) => `<a class="chip" href="#${slugify(t)}">${esc(t)} <span class="count">${topicPosts(t).length}</span></a>`).join('')}</nav>
${used.map((t) => { const list = topicPosts(t); return `<section class="block" id="${slugify(t)}" style="padding-bottom:0"><h2>${esc(t)}</h2>${postGrid(list.slice(0, 3))}
<ul class="sitemap-list blog-links">${list.slice(3).map((p) => `<li><a href="/blog/${p.slug}/">${esc(p.h1)}</a></li>`).join('')}</ul></section>`; }).join('')}
</div>${ctaBand()}`;
  const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/blog/${p.slug}/`), name: p.h1 })) };
  add('/blog/', layout({ path: '/blog/', title: 'Truck Body Fabrication & Car Repair Guides | 0725310112', description: `Guides to truck, lorry and van body fabrication, car repair, servicing, diagnostics, accident repair and hybrid cars from ${site.name}, Nairobi.`, body, jsonld: [cr.ld, itemList], priority: 0.8 }));
}
for (const p of posts) {
  const path = `/blog/${p.slug}/`;
  const cr = crumbs([['Home', '/'], ['Guides', '/blog/'], [p.crumb, path]]);
  const hero = heroOf(p);
  const strip = workStrip(groupIdOf(p), hashOf(p.slug));
  const more = topicPosts(p.topic).filter((x) => x !== p);
  const start = more.length ? hashOf(p.slug) % more.length : 0;
  const related = [...more.slice(start), ...more.slice(0, start)].slice(0, 6);
  const body = `<div class="wrap">${cr.html}
<header class="page-head post-head"><span class="eyebrow">${esc(p.topic)}</span><h1>${esc(p.h1)}</h1><p>${esc(p.excerpt)}</p>
  <p class="post-meta">By the ${gName} team · Updated <time datetime="${p.updated}">${fmtDate(p.updated)}</time> · ${readMin(p)} min read</p></header>
<div class="two-col post-layout">
  <div>
    <img class="post-hero" src="${hero}" alt="${esc(`${p.h1}: ${p.topic.toLowerCase()} by ${site.name}, Nairobi`)}" title="${esc(p.h1)}" width="1200" height="800" fetchpriority="high">
    <article class="prose post-body">${p.html}
      ${strip.html}
      <h2>${esc(p.h1)}: FAQs</h2>${faqHtml(p.faq)}
    </article>
  </div>
  <aside class="post-aside"><div class="order-box blog-order" id="order"><div><div class="step-label">Order / booking form</div><h2 class="blog-order-h">Get a quote from ${site.name}</h2><p class="muted small" style="margin:0">Send your request straight to our WhatsApp. No payment needed now.</p></div>
    ${requestFormHtml({ makes: MAKES, I, service: formFor(p) })}</div>
    ${contactBox}
  </aside>
</div>
<section class="block"><div class="section-head"><div><h2>More guides: ${esc(p.topic)}</h2></div><a class="link-arrow" href="/blog/#${slugify(p.topic)}">All ${esc(p.topic.toLowerCase())} guides →</a></div>${postGrid(related)}</section>
</div>${ctaBand()}`;
  const article = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.h1.slice(0, 110), name: p.title, description: p.description, image: [abs(hero)], datePublished: p.published, dateModified: p.updated, inLanguage: 'en-KE', keywords: p.keyword, wordCount: wordCount(p.html),
    author: { '@type': 'Organization', name: site.name, url: site.url }, publisher: { '@id': abs('/#business') }, mainEntityOfPage: abs(path), areaServed: { '@type': 'Country', name: 'Kenya' } };
  add(path, layout({ path, title: p.title, description: p.description, body, image: hero, preload: hero, priority: 0.7,
    images: [{ loc: abs(hero), title: p.h1, caption: p.keyword }, ...strip.photos.map((x) => ({ loc: abs(workSrc(x.file)), title: x.caption, caption: x.alt }))], jsonld: [cr.ld, article, faqLd(p.faq)] }));
}

// Services hub pages: every page in the group, A to Z
const HUB_LEAD = {
  fabrication: 'Truck, lorry, van and pickup bodies designed, fabricated and repaired in Nairobi for customers across Kenya.',
  painting: 'Car spray painting, full resprays, lorry painting, fleet branding, wrapping and window tinting.',
  accident: 'Accident repair, panel beating, dent removal, bumpers and chassis straightening for cars and trucks, insurance or cash.',
  modification: 'Body kits, ceramic coating, detailing, vehicle conversions, tail lifts, rims and headlights.',
  repair: 'Engine, gearbox, suspension, brakes, AC, diagnostics, auto electrical and servicing by trusted mechanics.',
  brands: 'Specialist servicing and repairs for Range Rover, Mercedes-Benz, BMW, Audi, Porsche, Toyota, Subaru, Mazda and more.',
  garages: 'A trusted car garage and mechanics in Nairobi, serving drivers from every estate, road and nearby town.',
  trucks: 'Truck, lorry, bus and trailer repair: engines, gearboxes, clutches, air brakes, suspension, diagnostics and servicing.',
  heavy: 'Repair and maintenance for excavators, backhoes, loaders, bulldozers, graders, forklifts, generators and factory machines.',
  towns: 'Truck body builders serving Nairobi, Mombasa, Nakuru, Eldoret, Kisumu, Thika and towns across Kenya.',
};
for (const g of SERVICE_GROUPS) {
  const path = g.hub;
  const list = groupPosts[g.id];
  const cr = crumbs([['Home', '/'], [g.name, path]]);
  const body = `<div class="wrap">${cr.html}
<header class="page-head"><span class="eyebrow" style="color:var(--accent)">${esc(gName)}</span><h1>${esc(g.name)} in Nairobi &amp; Kenya</h1><p>${HUB_LEAD[g.id]} Call <a href="tel:${site.phone.replace(/\s/g, '')}">${site.phone}</a> or WhatsApp for a free quote.</p>
<div class="hero-ctas"><a class="btn btn-primary" href="/garage/book/">Book or get a quote</a><a class="btn btn-wa" href="${waLink(`Hi, I would like a quote for ${g.name.toLowerCase()}.`)}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a></div></header>
${featured(g).length ? `<h2>Most popular</h2><div class="chips" style="margin-bottom:18px">${featured(g).map(([h, l]) => `<a class="chip" href="${h}">${esc(l)}</a>`).join('')}</div>` : ''}
${groupGallery(g.id) ? `<h2>Our work: ${esc(g.name.toLowerCase())}</h2><p>Recent jobs from our Nairobi workshop. Number plates are blurred.</p>${groupGallery(g.id)}` : ''}
<h2>All ${esc(g.name.toLowerCase())} pages (${list.length})</h2>
<ul class="sitemap-list blog-links">${list.map((p) => `<li><a href="/blog/${p.slug}/">${esc(p.h1)}</a></li>`).join('')}</ul>
<h2>Other services</h2><div class="chips" style="margin-bottom:32px">${SERVICE_GROUPS.filter((x) => x !== g).map((x) => `<a class="chip" href="${x.hub}">${esc(x.name)}</a>`).join('')}</div>
</div>${ctaBand()}`;
  const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/blog/${p.slug}/`), name: p.h1 })) };
  add(path, layout({ path, title: `${g.name} in Nairobi & Kenya | ${PHONE_TITLE}`, description: [`${g.name}: ${HUB_LEAD[g.id]} Call ${PHONE_TITLE}.`, `${g.name}: ${HUB_LEAD[g.id]}`].find((d) => d.length <= 160) || HUB_LEAD[g.id], body, jsonld: [cr.ld, itemList], priority: 0.9 }));
}

// Simple content pages
function simplePage(path, h1, title, description, html, priority = 0.5, noindex = false) {
  const cr = crumbs([['Home', '/'], [h1, path]]);
  add(path, layout({ path, title, description, noindex, priority, jsonld: [cr.ld], body: `<div class="wrap">${cr.html}<header class="page-head"><h1>${h1}</h1></header><div class="prose" style="padding-bottom:48px">${html}</div></div>` }));
}
simplePage('/about/', `About ${site.name}`, `About ${site.name}: Car Repair Garage & Truck Body Fabricators, Nairobi`, `${site.name} is a car repair garage and truck, lorry and van body fabrication workshop in Nairobi, with honest quotes and WhatsApp updates.`,
  `<p>${site.name} is a car repair garage and body fabrication workshop in ${esc(site.garage.address || site.address)}. We look after private cars, company vehicles and commercial fleets across Kenya.</p>
  <h2>What we do</h2><ul><li>Truck, lorry and van body fabrication: box, dropside, flatbed, high-side, cattle and tipper bodies, van shelving and body repairs</li><li>Car servicing: minor, major and full services</li><li>Engine, gearbox, suspension, brake, cooling and AC repairs</li><li>Computerised diagnostics and auto electrical work</li><li>Accident repair, panel beating and spray painting, for insurance claims or cash</li><li>Hybrid car servicing and repairs</li><li>Check-ups and pre-purchase inspections</li></ul>
  <p>We specialise in Range Rover, Mercedes-Benz, BMW, Audi, Porsche and Toyota, and we work on most other makes on Kenyan roads.</p>
  <h2>How we work</h2><p>We inspect first, explain what we find and agree the price with you before any work starts. While your vehicle is with us, we send updates and photos on WhatsApp.</p>
  <p><a class="btn btn-primary" href="/garage/book/">Book a service or repair</a></p>`);
simplePage('/contact/', 'Contact us', `Contact ${site.name}: Car Repair & Body Fabrication, Nairobi`, `Contact ${site.name} on WhatsApp, phone or email to book a car service, repair, accident repair or truck body fabrication in Nairobi.`,
  `<p>The fastest way to reach us is WhatsApp. Our team replies during business hours (${site.hours}).</p>
  <p><a class="btn btn-wa" href="${waLink(`Hi, I would like a quote from ${gName}.`)}" target="_blank" rel="noopener">${I.wa} WhatsApp ${site.phone}</a></p>
  <table class="spec kv" style="background:#fff;border:1px solid var(--line);border-radius:12px"><tbody><tr><th>Phone</th><td><a href="tel:${tel}">${site.phone}</a></td></tr><tr><th>Email</th><td><a href="mailto:${site.email}">${site.email}</a></td></tr><tr><th>Location</th><td>${esc(site.garage.address || site.address)}</td></tr><tr><th>Hours</th><td>${site.hours}</td></tr></tbody></table>
  <p style="margin-top:20px">Know what you need? <a href="/garage/book/">Use the order form</a> and we will confirm on WhatsApp.</p>`);
simplePage('/privacy/', 'Privacy policy', `Privacy Policy | ${site.name}`, `How ${site.name} uses the personal information you share when booking a service, repair or body fabrication.`,
  `<p>When you send a booking or quote request we collect your name, phone number, optional email address and area, together with your vehicle details, photos and the work you need. We use this information only to quote, carry out the work and contact you about it.</p>
  <p>Requests are sent to our team by email and, if you choose, through WhatsApp. We do not sell or share your data with third parties, except where needed for your job (for example, with your insurer for an accident claim you ask us to handle).</p>
  <p>We handle personal data in line with the Kenya Data Protection Act, 2019. To access or delete your information, contact <a href="mailto:${site.email}">${site.email}</a>.</p>`, 0.2);
{
  const gCredits = existsSync(join(SRC, 'data', 'garage-image-credits.json')) ? Object.values(JSON.parse(await readFile(join(SRC, 'data', 'garage-image-credits.json'), 'utf8'))) : [];
  const rows = gCredits.map((g) => `<li><a href="${esc(g.source)}" target="_blank" rel="noopener nofollow">${esc(g.title)}</a> by ${esc(g.artist)}, ${esc(g.license)}</li>`).join('');
  simplePage('/credits/', 'Image credits', `Image Credits | ${site.name}`, 'Credits and licences for photographs used on this website.',
    `<p>Some photographs on this site are representative images from <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikimedia Commons</a>, used under the free licences listed below and cropped and resized for this website.</p><ul class="credits-list">${rows}</ul>`, 0.1);
}
{
  const sec = (h, links) => `<h2>${h}</h2><ul class="sitemap-list">${links.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul>`;
  const html = sec('Main pages', [['Home', '/'], ['Guides', '/blog/'], ['About', '/about/'], ['Contact', '/contact/'], ['Order form', '/garage/book/']])
    + sec('Garage & body fabrication', [['Car garage in Nairobi', '/garage/'], ['Car repair', '/garage/car-repair/'], ['Car service', '/garage/car-service/'], ['Car diagnostics & auto electrician', '/garage/car-diagnostics/'], ['Car check-up & pre-purchase inspection', '/garage/car-inspection/'], ['Accident repair', '/garage/accident-repair/'], ['Hybrid car service', '/garage/hybrid-car-service/'], ['Truck & van body fabrication', '/garage/body-fabrication/']])
    + sec('Specialists', garage.BRAND_PAGES.map((b) => [`${b.name} specialist`, `/garage/${b.slug}/`]))
    + TOPICS.map(([t]) => t).filter((t) => topicPosts(t).length).map((t) => sec(t, topicPosts(t).map((p) => [p.h1, `/blog/${p.slug}/`]))).join('');
  simplePage('/sitemap/', 'Sitemap', `Sitemap | ${site.name}`, `Every page on ${site.name}: garage services, specialist pages and ${posts.length} body fabrication and car repair guides.`, html, 0.4);
}
add('/404.html', layout({ path: '/404.html', noindex: true, title: `Page not found | ${site.name}`, description: 'Page not found.', body: `<div class="wrap" style="padding:64px 16px;text-align:center"><h1>We couldn't find that page</h1><p class="muted">The page may have moved. Try our garage services or send us a request.</p><p><a class="btn btn-primary" href="/garage/">Garage services</a> <a class="btn btn-ghost" href="/garage/book/">Book now</a></p></div>` }));

// ---------------------------------------------------------------- related-search tags from the keyword research
const keywords = JSON.parse(await readFile(join(SRC, 'data', 'keywords.json'), 'utf8'));
const tagged = addKeywordTags(pages, keywords, [], YEAR - 7);

// ---------------------------------------------------------------- write
await rm(OUT, { recursive: true, force: true });
for (const p of pages) {
  const file = p.path.endsWith('.html') ? join(OUT, p.path) : join(OUT, p.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, p.html);
}
await cp(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true });
await cp(join(SRC, 'static'), OUT, { recursive: true });

const uniq = [...new Map(sitemap.map((s) => [s.path, s])).values()];
const xmlEsc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
await writeFile(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${uniq.map((s) => `<url><loc>${abs(s.path)}</loc><lastmod>${today}</lastmod><priority>${s.priority.toFixed(1)}</priority>${(s.images || []).map((i) => `<image:image><image:loc>${xmlEsc(i.loc)}</image:loc><image:title>${xmlEsc(i.title)}</image:title><image:caption>${xmlEsc(i.caption)}</image:caption></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
const blogUrls = uniq.filter((s) => s.path.startsWith('/blog/') && s.path !== '/blog/');
await writeFile(join(OUT, 'sitemap-blog.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${blogUrls.map((s) => `<url><loc>${abs(s.path)}</loc><lastmod>${today}</lastmod><priority>${s.priority.toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`);
await writeFile(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /send-order.php\n\nSitemap: ${abs('/sitemap.xml')}\nSitemap: ${abs('/sitemap-blog.xml')}\n`);
await writeFile(join(OUT, 'site.webmanifest'), JSON.stringify({ name: `${site.name} Garage & Body Fabrication`, short_name: 'Elisa Motors', start_url: '/', display: 'standalone', background_color: '#faf8f4', theme_color: '#0e2a3a', icons: [{ src: '/assets/img/logo.png', sizes: '512x512', type: 'image/png' }] }));
await writeFile(join(OUT, 'favicon.svg'), I.logo.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
const php = (await readFile(join(SRC, 'send-order.php'), 'utf8')).replace('{{TO}}', site.email).replace('{{FROM}}', site.mailFrom).replace(/{{NAME}}/g, site.name).replace('{{WA}}', site.whatsapp).replace('{{PHONE}}', site.phone);
await writeFile(join(OUT, 'send-order.php'), php);
console.log(`Keyword tags added to ${tagged} pages`);
console.log(`Built ${pages.length} pages (${posts.length} guides), ${uniq.length} URLs in sitemap → dist/`);
