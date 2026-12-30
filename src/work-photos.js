// Real photos from the Elisa Motors workshop in Nairobi (src/assets/img/work/, number plates blurred).
// Each photo belongs to one or more sets; galleries and the blog "From our workshop" strip pick from a set.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const src = (f, sm) => `/assets/img/work/${f}${sm ? '-sm' : ''}.webp`;

export const PHOTOS = [
  // Mazda CX-8 accident repair
  ['mazda-cx8-accident-repair-before', 'Mazda CX-8 with the damaged front stripped for accident repair at Elisa Motors, Nairobi', 'Mazda CX-8: front stripped for accident repair', ['accident']],
  ['mazda-cx8-accident-damaged-parts', 'Damaged bumper, grille, lights and under-trays removed from a Mazda CX-8 for repair in Nairobi', 'Mazda CX-8: damaged parts removed and assessed', ['accident']],
  ['mazda-cx8-accident-repair-after', 'Mazda CX-8 after accident repair and spray painting at Elisa Motors, Nairobi', 'Mazda CX-8: repaired and painted', ['accident', 'repair']],
  ['mazda-cx8-repaired-rear', 'Repaired red Mazda CX-8 ready for collection at our Nairobi garage', 'Mazda CX-8: ready for collection', ['accident', 'repair']],
  // Toyota Harrier accident repair
  ['toyota-harrier-accident-repair-before', 'Toyota Harrier with front bumper, grille and lights removed for accident repair in Nairobi', 'Toyota Harrier: front damage stripped down', ['accident']],
  ['toyota-harrier-front-parts-removed', 'Toyota Harrier front parts laid out during accident repair at Elisa Motors', 'Toyota Harrier: parts laid out for repair', ['accident']],
  ['toyota-harrier-accident-repair-after', 'Toyota Harrier after accident repair, panel beating and painting in Nairobi', 'Toyota Harrier: repaired front', ['accident', 'repair']],
  ['toyota-harrier-repaired-side', 'Repaired white Toyota Harrier at Elisa Motors garage, Nairobi', 'Toyota Harrier: finished repair', ['accident', 'repair']],
  // Mechanical
  ['mazda-diesel-engine-bay-repair', 'Mazda Skyactiv diesel engine bay checked during repair at Elisa Motors, Nairobi', 'Engine bay check during a repair', ['repair']],
  ['toyota-harrier-engine-bay-service', 'Toyota Harrier engine bay during a service at our Nairobi garage', 'Engine checks before handover', ['repair']],
  // Trucks and buses
  ['isuzu-frr-truck-repair-nairobi', 'Isuzu FRR truck with front panels removed for repair at Elisa Motors, Nairobi', 'Isuzu FRR: front panels removed for repair', ['trucks']],
  ['isuzu-frr-truck-front-repair', 'Isuzu FRR truck front repair in progress at our Nairobi workshop', 'Isuzu FRR: front repair in progress', ['trucks', 'accident']],
  ['staff-bus-front-rebuild', 'Staff bus front being rebuilt at the Elisa Motors workshop in Nairobi', 'Staff bus: front being rebuilt', ['trucks']],
  ['bus-front-panel-fabrication', 'New steel front panel and grille fabricated for a staff bus in Nairobi', 'Staff bus: new front panel and grille', ['trucks', 'fabrication']],
  // Body fabrication
  ['truck-box-body-fabrication-nairobi', 'New truck box body with double rear doors built at Elisa Motors, Nairobi', 'New box body with rear doors', ['fabrication']],
  ['truck-bodies-workshop-nairobi', 'Truck bodies under construction in the Elisa Motors fabrication yard, Nairobi', 'Truck bodies in our fabrication yard', ['fabrication', 'trucks']],
  ['cage-truck-bodies-fabrication', 'Row of steel cage truck bodies being fabricated in Nairobi', 'Steel cage bodies in production', ['fabrication']],
  ['canter-cage-body-kenya', 'Mitsubishi Canter lorry with a new high-side cage body, Kenya', 'Canter with a new high-side cage body', ['fabrication', 'trucks']],
  ['isuzu-chassis-body-mounting', 'Isuzu truck chassis with cross-members fitted for body mounting in Nairobi', 'Isuzu chassis ready for body mounting', ['fabrication', 'trucks']],
  ['lorry-chassis-ready-for-bodies', 'Lorry chassis lined up for new bodies at our Nairobi workshop', 'Chassis lined up for new bodies', ['fabrication']],
  ['truck-subframe-fabrication', 'Steel truck subframe and floor frame being fabricated in Nairobi', 'Subframe and floor frame fabrication', ['fabrication']],
  ['box-body-frame-fabrication', 'Box body steel frame under construction at Elisa Motors, Nairobi', 'Box body frame under construction', ['fabrication']],
  ['steel-truck-body-welding', 'Welders building a steel body on a heavy truck in Nairobi', 'Welding a steel body on a heavy truck', ['fabrication', 'trucks']],
  ['steel-box-body-fabrication', 'Steel box body shell fabricated in our Nairobi workshop', 'Steel box body shell', ['fabrication']],
  ['steel-body-panel-fabrication', 'Fabricated steel body side panel at Elisa Motors, Nairobi', 'Fabricated steel side panel', ['fabrication']],
  ['recovery-flatbed-body-fabrication', 'Recovery truck flatbed body with winch built in Nairobi', 'Recovery flatbed body with winch', ['fabrication', 'trucks']],
  ['recovery-flatbed-winch-body', 'Finished blue recovery flatbed body with rear lights and mudguards, Nairobi', 'Finished recovery flatbed body', ['fabrication']],
  ['recovery-truck-ramps-fabrication', 'Loading ramps fabricated for a recovery flatbed truck in Nairobi', 'Loading ramps for a recovery truck', ['fabrication']],
].map(([file, alt, caption, sets]) => ({ file, alt, caption, sets }));

const inSet = (set) => PHOTOS.filter((p) => p.sets.includes(set));
const fig = (p, { sm = true, lazy = true } = {}) => `<figure class="work-photo"><img src="${src(p.file, sm)}" alt="${esc(p.alt)}" title="${esc(p.caption)}" width="${sm ? 600 : 1200}" height="${sm ? 450 : 900}"${lazy ? ' loading="lazy" decoding="async"' : ''}><figcaption>${esc(p.caption)}</figcaption></figure>`;

// A grid of photos from a set (or a list of file names)
export function workGallery(setOrFiles, limit = 8) {
  const list = Array.isArray(setOrFiles) ? setOrFiles.map((f) => PHOTOS.find((p) => p.file === f)).filter(Boolean) : inSet(setOrFiles);
  return `<div class="work-grid">${list.slice(0, limit).map((p) => fig(p)).join('')}</div>`;
}

// Before and after pair for one job
export const beforeAfter = (before, after, title) => {
  const [b, a] = [before, after].map((f) => PHOTOS.find((p) => p.file === f));
  return `<div class="ba-card"><h3>${esc(title)}</h3><div class="ba-pair">${fig(b).replace('<figcaption>', '<figcaption><b>Before</b> ')}${fig(a).replace('<figcaption>', '<figcaption><b>After</b> ')}</div></div>`;
};

// Which photo set fits a services group (heavy machinery has no workshop photos yet)
const GROUP_SET = { accident: 'accident', painting: 'accident', fabrication: 'fabrication', towns: 'fabrication', modification: 'fabrication', trucks: 'trucks', repair: 'repair', brands: 'repair', garages: 'repair' };

// Three photos for a blog post, chosen by its services group and varied by slug
export function workStrip(groupId, seed) {
  const set = GROUP_SET[groupId];
  if (!set) return { html: '', photos: [] };
  const list = inSet(set);
  const start = seed % list.length;
  const photos = [0, 1, 2].map((i) => list[(start + i * 2) % list.length]).filter((p, i, a) => a.indexOf(p) === i);
  return { photos, html: `<h2>From our workshop</h2><p>Recent jobs at Elisa Motors in Nairobi. Number plates are blurred to protect our customers.</p><div class="work-grid work-strip">${photos.map((p) => fig(p)).join('')}</div>` };
}
export const workSrc = src;
// Gallery for a services hub page
export const groupGallery = (groupId, limit = 8) => (GROUP_SET[groupId] ? workGallery(GROUP_SET[groupId], limit) : '');
