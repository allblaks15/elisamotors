import { TRUCK_REPAIR } from './services-trucks.js';
// Keyword pages: every keyword in src/data/keywords.json that has no hand-written post gets a short,
// conversion-focused page in the blog template (title, intro, what we do, price pointer, booking steps, FAQs).
// Brand and mechanic searches are category 109 in the keyword list.

// Other companies' names: never published as our pages (they redirect to /garage/ in vercel.json)
export const COMPETITOR = /kingsway|cfao|dt dobie|cmc motors|simba colt|crown motors|vehicare|banbros|labh singh|kehar singh|sai raj|master fabricators|associated vehicle|isuzu east africa|bhachu|randall steel|choda|q c bodies/;

const BRANDS = [
  ['range rover', 'Range Rover', '/garage/range-rover-specialist/', 'air suspension, coolant leaks, oil leaks on V6 and V8 engines, ZF gearbox service and Land Rover diagnostics'],
  ['land rover', 'Land Rover', '/garage/range-rover-specialist/', 'Discovery and Defender servicing, air suspension, diesel engine faults and Land Rover diagnostics'],
  ['land cruiser', 'Land Cruiser', '/garage/toyota-specialist/', 'V8 and LC300 servicing, D-4D injectors, suspension and 4x4 drivetrain repairs'],
  ['mercedes', 'Mercedes-Benz', '/garage/mercedes-benz-specialist/', '7G and 9G-Tronic gearbox service, Airmatic suspension, AdBlue faults and Mercedes diagnostics'],
  ['bmw', 'BMW', '/garage/bmw-specialist/', 'cooling system repairs, oil leaks, timing chain and VANOS faults, xDrive service and BMW diagnostics'],
  ['audi', 'Audi', '/garage/audi-specialist/', 'S tronic and DSG gearbox service, timing chain checks, oil consumption and Audi diagnostics'],
  ['porsche', 'Porsche', '/garage/porsche-specialist/', 'PDK gearbox service, air suspension, cooling pipes and Porsche diagnostics'],
  ['volkswagen', 'Volkswagen', '/garage/', 'DSG gearbox service, TSI timing chains, electrical faults and VW diagnostics'],
  ['vw', 'Volkswagen', '/garage/', 'DSG gearbox service, TSI timing chains, electrical faults and VW diagnostics'],
  ['toyota', 'Toyota', '/garage/toyota-specialist/', 'D-4D injectors, CVT and automatic gearboxes, hybrid systems, suspension and servicing'],
  ['prado', 'Toyota Prado', '/garage/toyota-specialist/', 'D-4D injectors, 2.8 diesel DPF faults, suspension bushes and full servicing'],
  ['hilux', 'Toyota Hilux', '/garage/toyota-specialist/', 'diesel injectors, clutch and gearbox, suspension and leaf springs and servicing'],
  ['harrier', 'Toyota Harrier', '/garage/toyota-specialist/', 'hybrid system checks, CVT service, suspension and servicing'],
  ['fielder', 'Toyota Fielder', '/garage/toyota-specialist/', 'CVT service, suspension, engine mounts and servicing'],
  ['probox', 'Toyota Probox', '/garage/toyota-specialist/', 'servicing, suspension, clutch and CVT repairs for hard-working business cars'],
  ['lexus', 'Lexus', '/garage/toyota-specialist/', 'hybrid systems, air suspension, gearbox service and Lexus diagnostics'],
  ['subaru', 'Subaru', '/garage/', 'boxer engine head gaskets, turbo faults, CVT service and AWD drivetrain repairs'],
  ['mazda', 'Mazda', '/garage/', 'SkyActiv diesel carbon build-up, DPF faults, gearbox service and suspension'],
  ['nissan', 'Nissan', '/garage/', 'CVT gearbox repairs, e-Power systems, suspension and servicing'],
  ['honda', 'Honda', '/garage/hybrid-car-service/', 'Fit Hybrid and Vezel gearbox faults, hybrid batteries and servicing'],
  ['mitsubishi', 'Mitsubishi', '/garage/', 'Outlander PHEV systems, diesel faults, 4x4 drivetrain and servicing'],
  ['isuzu', 'Isuzu', '/garage/', 'D-Max and truck diesel engines, clutch, suspension and body fabrication'],
  ['suzuki', 'Suzuki', '/garage/', 'Swift and Vitara servicing, gearbox, suspension and electrical repairs'],
  ['ford', 'Ford', '/garage/', 'Ranger diesel engines, gearbox, 4x4 and electrical repairs'],
  ['volvo', 'Volvo', '/garage/', 'XC60 and XC90 servicing, gearbox, suspension and Volvo diagnostics'],
  ['jaguar', 'Jaguar', '/garage/range-rover-specialist/', 'cooling, air suspension, gearbox service and JLR diagnostics'],
  ['hyundai', 'Hyundai', '/garage/', 'servicing, gearbox, suspension and electrical repairs'],
  ['kia', 'Kia', '/garage/', 'servicing, gearbox, suspension and electrical repairs'],
  ['peugeot', 'Peugeot', '/garage/', 'servicing, gearbox, suspension and electrical repairs'],
  ['jeep', 'Jeep', '/garage/', 'Wrangler and Grand Cherokee servicing, 4x4 drivetrain and electrical repairs'],
  ['daihatsu', 'Daihatsu', '/garage/', 'servicing, CVT, suspension and engine repairs'],
  ['german', 'German car', '/garage/', 'Mercedes-Benz, BMW, Audi, VW and Porsche servicing, gearboxes and diagnostics'],
  ['european', 'European car', '/garage/', 'German and British car servicing, gearboxes, suspension and diagnostics'],
  ['british', 'British car', '/garage/range-rover-specialist/', 'Range Rover, Land Rover and Jaguar servicing and repairs'],
  ['japanese', 'Japanese car', '/garage/toyota-specialist/', 'Toyota, Subaru, Mazda, Nissan and Honda servicing and repairs'],
  ['korean', 'Korean car', '/garage/', 'Hyundai and Kia servicing and repairs'],
];

const slugOf = (kw) => kw.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const brandOf = (kw) => BRANDS.find(([k]) => new RegExp(`\\b${k}\\b`).test(kw));
export const placeOf = (kw) => {
  const m = kw.match(/\b(?:in|along|on)\s+(.+?)(?:\s+(?:nairobi|area))?$/);
  if (!m) return null;
  const p = m[1].replace(/\bnairobi\b/, '').trim();
  return p && !/^(kenya|nairobi)$/.test(p) ? p.replace(/\b\w/g, (c) => c.toUpperCase()) : null;
};

// Which dedicated service page (with full prices) each kind of search should point to
const PRICE_PAGE = [
  [/^(?!.*\b(tipper|truck|lorry|isuzu|pto|ac|car|cars)\b).*(heavy machinery|heavy equipment|construction machinery|plant machinery|excavator|backhoe|jcb|wheel loader|bulldozer|grader|forklift|undercarriage|caterpillar|komatsu|hitachi|generator|industrial compressor|factory machine|hydraulic pump repair nairobi|hydraulic system repair heavy|crane repair|mobile crane|road roller|vibratory roller|compactor repair|skid steer|bobcat|telehandler|tractor repair|farm tractor|tractor service|final drive|swing motor|travel motor|hydraulic control valve|hydraulic hose|crusher|quarry machine|plant hire|generator service|perkins generator|cummins generator|fg wilson|forklift repair|heavy machinery)/, '/blog/heavy-machinery-repair-nairobi/', 'heavy machinery repair prices'],
  [TRUCK_REPAIR, '/blog/truck-repair-nairobi/', 'truck repair prices'],
  [/tint/, '/blog/car-window-tinting-nairobi/', 'window tinting prices'],
  [/wrap/, '/blog/car-wrapping-nairobi/', 'car wrapping prices'],
  [/respray|spray|paint/, '/blog/car-spray-painting-nairobi/', 'spray painting prices'],
  [/dent/, '/blog/paintless-dent-repair-nairobi/', 'dent repair prices'],
  [/bumper/, '/blog/bumper-repair-nairobi/', 'bumper repair prices'],
  [/chassis/, '/blog/chassis-straightening-nairobi/', 'chassis straightening prices'],
  [/accident|panel|scratch/, '/blog/accident-repair-garage-nairobi/', 'accident repair prices'],
  [/gearbox|transmission|clutch|cvt|dsg|transfer case|differential|prop shaft/, '/blog/automatic-gearbox-repair-nairobi/', 'gearbox repair prices'],
  [/suspension|shock|bush|steering|wheel bearing|cv joint|control arm/, '/blog/suspension-repair-nairobi/', 'suspension repair prices'],
  [/brake|abs|handbrake/, '/blog/brake-system-repair-nairobi/', 'brake repair prices'],
  [/\bac\b|air conditioning|heater|compressor/, '/blog/car-ac-repair-nairobi/', 'car AC repair prices'],
  [/exhaust|muffler|catalytic|dpf|egr|smoke/, '/blog/exhaust-repair-nairobi/', 'exhaust repair prices'],
  [/engine|overhaul|head gasket|turbo|injector|timing|overheat|radiator|water pump|thermostat|mounting|knock|power/, '/blog/engine-overhaul-nairobi/', 'engine repair prices'],
  [/diagnos|scan|electric|wiring|sensor|warning|battery|alternator|starter|window|lock|alarm|fuse|horn|mirror|wiper|gauge|light|push to start|mileage/, '/blog/car-diagnostics-nairobi/', 'diagnostics prices'],
  [/body build|fabricat|truck bod|lorry bod/, '/blog/truck-body-builders-in-kenya/', 'truck body prices'],
  [/./, '/blog/full-car-service-nairobi/', 'car service prices'],
];
const pricePage = (kw) => PRICE_PAGE.find(([re]) => re.test(kw));

export function keywordPost(k, h, date) {
  const kw = k.kw.trim().toLowerCase();
  const { site, telA, waA, a } = h;
  const brand = brandOf(kw);
  const place = placeOf(kw);
  const [, priceHref, priceLabel] = pricePage(kw);
  const isCost = /cost|price|how much|package|plan/.test(kw);
  const isFab = /body build|fabricat|truck bod|lorry bod/.test(kw);
  const isRepair = [104, 105, 106].includes(k.cat);
  const wa = (t) => waA(`Hi ${site.name}, ${t}`, 'WhatsApp us');

  let intro, offer, why, faq;
  if (k.cat === 110) {
    intro = `Need <b>${kw}</b>? Elisa Motors repairs and maintains heavy machinery for contractors, quarries, farms, factories and plant hire companies: excavators, backhoes, loaders, bulldozers, graders, forklifts, compressors, generators and factory machines. We diagnose first and quote in writing, so your machine is back to work fast.`;
    offer = ['Diagnosis and troubleshooting', 'Engine overhauls and rebuilds', 'Hydraulic pumps, valves and cylinders', 'Transmission and powertrain repairs', 'Electrical and ECU diagnostics', 'Routine service and preventive maintenance'];
    why = ['Diagnosis before parts are replaced', 'Engine, hydraulic and electrical repairs in one team', 'Genuine and quality aftermarket parts', 'CAT, Komatsu, Hyundai, Volvo, JCB, Hitachi, Doosan and SANY'];
    faq = [['Which machines do you repair?', 'Excavators, backhoes, wheel loaders, bulldozers, graders, forklifts, cranes, compressors, generators and factory machines.'], ['Can you repair on site?', 'Call us with the machine and location; we advise whether it can be done on site.'], ['How do I get a quote?', `Send the machine model, hours, fault and photos to ${site.phone} on WhatsApp.`]];
  } else if (k.cat === 111 || TRUCK_REPAIR.test(kw)) {
    intro = `Need <b>${kw}</b>? Elisa Motors repairs and services trucks, lorries, buses and trailers in Nairobi: engines, gearboxes, clutches, air brakes, suspension, differentials and electrics on Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW, HOWO, UD and Tata. We diagnose first and quote in writing, so your truck is back on the road fast.`;
    offer = ['Road test and ECU diagnostics', 'Engine, injector and turbo repairs', 'Gearbox, clutch and differential repairs', 'Air brakes, suspension and leaf springs', 'Scheduled truck and fleet servicing', `More: ${a('/blog/truck-repair-nairobi/', 'truck repair in Nairobi')}`];
    why = ['Diagnosis before parts are replaced', 'Mechanical, electrical and body work in one workshop', 'Genuine and quality aftermarket parts', 'WhatsApp photos and updates'];
    faq = [['Which trucks do you repair?', 'Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW, HOWO, UD and Tata trucks, plus buses and trailers.'], ['How long will my truck be off the road?', 'Services take a day; most repairs one to five days.'], ['How do I get a quote?', `Send the truck model, mileage and fault to ${site.phone} on WhatsApp.`]];
  } else if (brand) {
    const [, name, page, jobs] = brand;
    intro = `Looking for <b>${kw}</b>? Elisa Motors Garage services and repairs ${name} vehicles with the right scan tools and genuine or OEM-grade parts. We handle ${jobs}, and we give you a written quote before any work starts.`;
    offer = [`${name} servicing to the manufacturer schedule`, `${name} diagnostics with dealer-level scan tools`, 'Engine, gearbox and suspension repairs', 'Accident repair and colour-matched painting', 'Pre-purchase inspections'];
    why = [`Mechanics who work on ${name} vehicles every week`, 'Written quote before any work starts', 'Old parts shown to you on request', 'WhatsApp photos and updates'];
    faq = [[`Do you service ${name} vehicles in Nairobi?`, `Yes. We service and repair ${name} vehicles at our Nairobi workshop, including ${jobs}.`], [`Is your ${name} service cheaper than the dealer?`, 'Usually, yes. We use genuine or OEM-grade parts and quote in writing so you can compare.'], [`How do I book my ${name}?`, `Call ${site.phone}, WhatsApp us or use the order form on this page.`]];
    offer.push(`More: ${a(page, `${name} specialist page`)}`);
  } else if (isFab) {
    intro = `Need <b>${kw}</b>? Elisa Motors designs, fabricates and repairs truck, lorry and van bodies in Nairobi for customers across Kenya: tipper, box, dropside, flatbed, insulated and tanker bodies, built to NTSA requirements.`;
    offer = ['Tipper, box, dropside and flatbed bodies', 'Insulated and refrigerated bodies', 'Water bowsers and exhauster tanks', 'Body repairs and conversions', 'Branding and painting'];
    why = ['Bodies drawn around your chassis and payload', 'Steel specification written on the quote', 'Progress photos on WhatsApp', 'Help with NTSA inspection paperwork'];
    faq = [['How long does a truck body take?', 'Most bodies take one to three weeks depending on the type.'], ['Do you build on all truck makes?', 'Yes: Isuzu, Fuso, Hino, FAW, Howo, Tata, Scania, Mercedes-Benz and more.'], ['How do I get a quote?', `Send your truck model and the body you need to ${site.phone} on WhatsApp.`]];
  } else if (place) {
    intro = `Searching for <b>${kw}</b>? Drivers from ${place} bring their cars to Elisa Motors Garage in Nairobi for servicing, repairs, diagnostics and accident work. Book online or on WhatsApp, and we send you directions and a confirmed time.`;
    offer = ['Minor, major and full car service', 'Engine, gearbox, suspension and brake repairs', 'Computerised diagnostics and auto electrical', 'Accident repair, panel beating and spray painting', 'Truck and van body fabrication'];
    why = [`Easy to reach from ${place}`, 'Honest diagnosis and a written quote', 'Specialists in Toyota, Mercedes-Benz, BMW, Audi, Range Rover and Porsche', 'WhatsApp updates while your car is with us'];
    faq = [[`Do you serve customers from ${place}?`, `Yes. Many of our customers drive in from ${place}. WhatsApp us and we send directions to the workshop.`], ['Can I book the same day?', 'Often, yes. Call or WhatsApp to check today\'s slots.'], ['Do I pay to book?', 'No. You only pay after we agree the work and complete it.']];
  } else if (isCost) {
    intro = `Want to know the <b>${kw}</b>? Prices depend on your car, the parts and the labour, so Elisa Motors Garage gives you a written quote before any work starts. Below is what affects the price and how to get an exact figure fast.`;
    offer = ['Price confirmed in writing after inspection', 'Parts and labour listed separately', 'Genuine or OEM-grade parts options', 'No work starts without your approval'];
    why = ['Clear, itemised quotes', 'Quality parts with old parts shown on request', 'Experienced mechanics', 'Fast WhatsApp quotes with photos'];
    faq = [[`What affects the ${kw}?`, 'The car model, engine size, the parts chosen (genuine or OEM-grade) and how much labour the job takes.'], ['Can I get a quote on WhatsApp?', `Yes. Send your car model, year and the problem to ${site.phone}.`], ['Do you charge for quotes?', 'No. Diagnosis may carry a small fee if a scan or road test is needed, and we tell you first.']];
  } else if (isRepair) {
    intro = `Need <b>${kw}</b>? Elisa Motors Garage diagnoses the cause first, explains the fix and agrees the price with you before we start. Our mechanics repair Japanese, German and British cars with quality parts, and many jobs are done the same or next day.`;
    offer = ['Road test and computerised diagnosis', 'Repair with genuine or OEM-grade parts', 'Clear written quote before work starts', 'Fault codes cleared and car road tested after repair'];
    why = ['We fix the cause, not just the symptom', 'Old parts shown to you on request', 'Same-day service for many jobs', 'WhatsApp photos and updates'];
    faq = [['How fast can you fix it?', 'Many jobs are done the same or next day once parts are confirmed.'], ['Do you use genuine parts?', 'We use genuine or OEM-grade parts and tell you which before fitting.'], ['How do I book?', `Call ${site.phone}, WhatsApp us or use the order form on this page.`]];
  } else {
    intro = `Looking for <b>${kw}</b>? Elisa Motors Garage is a trusted car garage and truck body workshop in Nairobi. We service and repair cars, fix accident damage and build truck bodies, with honest quotes before any work starts.`;
    offer = ['Car service and maintenance', 'Engine, gearbox, suspension and brake repairs', 'Diagnostics and auto electrical', 'Accident repair and spray painting', 'Truck and van body fabrication'];
    why = ['Honest mechanics and written quotes', 'Computerised diagnostics', 'Quality parts', 'WhatsApp booking and updates'];
    faq = [['Where is your garage?', 'Our workshop is in Nairobi. WhatsApp us and we send directions.'], ['Which cars do you work on?', 'Toyota, Subaru, Mazda, Nissan, Honda, Mercedes-Benz, BMW, Audi, Range Rover, Porsche and more.'], ['How do I book?', `Call ${site.phone}, WhatsApp us or use the order form on this page.`]];
  }

  const html = `
<p>${intro}</p>
<div class="note post-cta"><b>Free quote in minutes.</b> Call ${telA()} or ${wa(`I would like a quote for ${kw}.`)} with your car model and what you need. <a href="#order">Or use the order form</a>.</div>
<h2>What we do</h2>
<ul>${offer.map((o) => `<li>${o}</li>`).join('')}</ul>
<h2>Prices</h2>
<p>Every job is quoted in writing after we inspect the vehicle. For typical ranges, see our ${a(priceHref, priceLabel)}.</p>
<h2>Why book with Elisa Motors</h2>
<ul>${why.map((o) => `<li>${o}</li>`).join('')}</ul>
<h2>Book in 3 steps</h2>
<ol><li><b>Send your details:</b> car model, year and the work you need, by WhatsApp, phone or the form.</li><li><b>Get your quote:</b> we confirm the price and a time.</li><li><b>Drop off and relax:</b> we send photos and updates until the job is done.</li></ol>
<p><b>Ready?</b> Call ${telA()} or ${wa(`I would like to book ${kw}.`)} now.</p>
`;
  return { slug: slugOf(kw), keyword: kw, published: date, updated: date, html, faq, generated: true };
}
