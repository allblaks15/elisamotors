// Blog posts: garage, car repair and truck & van body fabrication guides.
// Each post file exports (h) => ({ ...post }). Every post is normalised here for SEO, so all of them get:
//   title       "<Keyword in proper case> | 0725310112"
//   description the keyword first, then a sentence that matches the post's topic
//   h1 / crumb  the keyword in proper case;  URL  /blog/<keyword-slug>/
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

// Every other .js file in this folder is a post; drop a new file in and it is published.
const DIR = import.meta.dirname;
const POSTS = await Promise.all(readdirSync(DIR).filter((f) => f.endsWith('.js') && f !== 'index.js').sort()
  .map(async (f) => (await import(pathToFileURL(join(DIR, f)))).default));

export const PHONE_TITLE = '0725310112';

// Topic groups (first match wins), with the line used in each post's meta description and on /blog/
export const TOPICS = [
  ['Tipper bodies', /tipper/, 'Tipper body design, steel thickness, hydraulics and NTSA-compliant builds for Isuzu, Hino, FAW and other trucks'],
  ['Water bowsers & tankers', /bowser|tanker|water tank|fuel tank|milk tank/, 'Water bowser and tanker fabrication, covering tank capacity, chassis choice, baffles, pumps and compliance'],
  ['Exhauster & vacuum tanks', /exhauster|vacuum|sewage|septic/, 'Exhauster and vacuum tank builds on truck chassis, covering tank size, pump, valves and compliance'],
  ['Box bodies & containers', /box body|container|reefer|refrigerat|insulat|cargo body|closed body|van body|freezer|cold room/, 'Box, container and insulated bodies for trucks and vans, built around your load and payload'],
  ['Cattle, dropside & flatbed bodies', /cattle|livestock|dropside|drop side|flatbed|flat bed|high side|highside|cage|crate/, 'Cattle, dropside, high-side and flatbed bodies for lorries and pickups, sized for your loads'],
  ['Bus, van & special bodies', /bus|matatu|ambulance|canopy|food truck|mobile|horse box|trailer|school van|shelving|partition/, 'Bus, van, canopy and special-purpose body building for businesses across Kenya'],
  ['Truck body fabrication', /fabricat|body build|body builder|truck bod|lorry bod|chassis|subframe|welding|steel/, 'Truck and lorry body fabrication covering design, materials, NTSA compliance and turnaround'],
  ['Accident repair & bodywork', /accident|panel|paint|spray|dent|bumper|respray|scratch|body ?work|rust/, 'Accident repair, panel beating and spray painting in Nairobi, for insurance claims or cash'],
  ['Hybrid cars', /hybrid|prius|aqua|e-power|electric/, 'Hybrid car servicing, diagnostics and repairs for Toyota, Honda and Nissan hybrids'],
  ['Diagnostics & auto electrical', /diagnos|electric|wiring|ecu|sensor|battery|alternator|starter|scan|check engine|warning light/, 'Computerised car diagnostics and auto electrical repairs for warning lights, batteries, alternators and wiring'],
  ['Engine, gearbox & mechanical repair', /engine|gearbox|transmission|clutch|overhaul|suspension|brake|steering|turbo|injector|radiator|overheat|timing|repair|mechanic|knock|smoke/, 'Engine, gearbox, suspension and brake repairs by trusted mechanics in Nairobi, with a quote before any work starts'],
  ['Car service & maintenance', /servic|oil|maintenance|tune|check-up|inspection/, 'Minor, major and full car servicing and check-ups in Nairobi with quality parts and clear quotes'],
  ['Garages & workshops', /./, 'Car repair, servicing, diagnostics, accident repair and truck body fabrication by trusted mechanics'],
];
export const topicOf = (kw) => TOPICS.find(([, re]) => re.test(kw.toLowerCase()));

// Proper case for search phrases: "isuzu frr tipper body kenya" -> "Isuzu FRR Tipper Body Kenya"
const UPPER = new Set(('ntsa kebs kra kes ksh frr fvr fvz fsr ftr fvm nkr npr nqr nmr nlr nhr cyz cxz exz faw jac ud bmw cvt abs ac dpf egr ecu obd obd2 '
  + '4x4 4x2 6x4 6x2 8x4 4wd 2wd awd v8 v6 lc200 lc300 tx txl vx zx gx uk suv gps cbd ppf led cng lpg hgv psv hdpe grp frp diy faq dsg amg gti xt phev hp kva '
  + 'howo jmc tgs tgm gl gx').split(' '));
const SMALL = new Set('a an and as at by for from in into of on or the to vs with per'.split(' '));
export function properCase(kw) {
  const words = kw.trim().split(/\s+/);
  return words.map((w, i) => {
    const lw = w.toLowerCase();
    if (UPPER.has(lw) || (lw === 'man' && /^(truck|tgs|tgm|tipper|lorry|body)/.test(words[i + 1] || ''))) return lw.toUpperCase();
    if (i > 0 && SMALL.has(lw)) return lw;
    if (/^\d/.test(lw)) return lw; // 10000-litre, 20ft, 6x4 stay as typed
    return lw.split('-').map((p) => (p ? p[0].toUpperCase() + p.slice(1) : p)).join('-');
  }).join(' ');
}
const HAS_PLACE = /\b(kenya|nairobi|mombasa|kisumu|nakuru|eldoret|thika|ruiru|machakos|nyeri|meru|kitengela|syokimau|mlolongo|westlands|industrial area|near me)\b/i;
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,.:;]$/, ''));
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function blogPosts({ site, YEAR }) {
  const tel = site.phone.replace(/\s/g, '');
  const wa = (text = `Hi ${site.name}, I read your guide and I'd like a quote.`) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const h = {
    site, YEAR,
    a: (href, text) => `<a href="${href}">${text}</a>`,
    waA: (text, label = site.phone) => `<a href="${wa(text)}" target="_blank" rel="noopener">${label}</a>`,
    telA: () => `<a href="tel:${tel}">${site.phone}</a>`,
    cta: (title, text, waText) => `<div class="note post-cta"><b>${title}</b> ${text} <a href="#order">Use the order form</a>, call ${h.telA()} or WhatsApp ${h.waA(waText || `Hi ${site.name}, ${title}`)}.</div>`,
  };
  const posts = POSTS.map((fn) => normalise(fn(h)));
  const seen = new Set();
  for (const p of posts) {
    if (seen.has(p.slug)) throw new Error(`Blog: duplicate slug ${p.slug}`);
    seen.add(p.slug);
  }
  return posts;
}

// SEO normalisation applied to every post
function normalise(p) {
  const kw = p.keyword.trim();
  const K = properCase(kw);
  const [topic, , line] = topicOf(kw);
  const place = HAS_PLACE.test(kw);
  p.topic = topic;
  p.h1 = K;
  p.crumb = K;
  p.title = `${K} | ${PHONE_TITLE}`;
  // Longest description that ends in a full sentence within 160 characters
  const where = place ? '' : ' in Nairobi, Kenya';
  const short = line.includes(',') ? line.slice(0, line.lastIndexOf(',')) : line;
  p.description = [
    `${K}: ${line}${where}. Free quote from Elisa Motors; book online or on WhatsApp.`,
    `${K}: ${line}${where}. Free quote from Elisa Motors.`,
    `${K}: ${line}${where}.`,
    `${K}: ${line}.`,
    `${K}: ${short}.`,
    `${K}. Free quote from Elisa Motors, Nairobi.`,
  ].find((d) => d.length <= 160) || clip(`${K}.`, 160);
  p.excerpt = `${K}: ${line.charAt(0).toLowerCase() + line.slice(1)}. What it involves, costs, turnaround and how to book with Elisa Motors.`;
  // Body text: proper-case the keyword and avoid "… kenya in Kenya"
  const raw = new RegExp(escRe(kw), 'g');
  p.html = p.html.replace(new RegExp(`<b>${escRe(kw)}</b> in Kenya`, 'g'), place ? `<b>${K}</b>` : `<b>${K}</b> in Kenya`)
    .replace(new RegExp(`${escRe(kw)} in Kenya`, 'g'), place ? K : `${K} in Kenya`)
    .replace(raw, K);
  p.faq = (p.faq || []).map(([q, a]) => [q.replace(raw, K), a.replace(raw, K)]);
  delete p.cars;
  return p;
}
