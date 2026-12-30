// Dedicated service pages: the money keywords, written in depth and grouped in the site menu.
// Each entry upgrades the blog post with the same slug (src/data/blog/<slug>.js) with specific content:
// what we do, indicative KSh prices, how we build/fix it, tips, FAQs, related services and keyword tags.
// Prices are indicative market ranges in Kenya; every job is quoted in writing after inspection.

import { RICH_GARAGE } from './services-garage.js';
import { RICH_HEAVY, HEAVY_STEPS, HEAVY_WHY } from './services-heavy.js';
import { RICH_TRUCK, TRUCK_STEPS, TRUCK_WHY } from './services-trucks.js';
import { RICH_PAINT } from './services-paint.js';

export const SERVICE_GROUPS = [
  { id: 'fabrication', name: 'Body Fabrication', hub: '/services/fabrication/',
    tags: /fabricat|body build|truck bod|lorry bod|tipper|bowser|tanker|exhauster|dropside|flatbed|box body|container|cattle|trailer|canopy|refrigerat|insulat|matatu|bus body|ambulance|freezer|curtain/,
    pages: [
      ['truck-body-builders-in-kenya', 'Truck body builders'], ['tipper-body-fabrication-nairobi', 'Tipper bodies'], ['water-bowser-fabrication-in-kenya', 'Water bowsers'],
      ['exhauster-truck-body-builders-in-kenya', 'Exhauster tanks'], ['box-body-truck-builders-in-kenya', 'Box bodies'], ['refrigerated-truck-body-builders-in-kenya', 'Refrigerated & insulated bodies'],
      ['dropside-truck-body-builders-in-kenya', 'Dropside bodies'], ['flatbed-truck-body-builders-in-kenya', 'Flatbed bodies'], ['cattle-carrier-lorry-body-fabrication-nairobi', 'Cattle bodies'],
      ['trailer-manufacturers-in-kenya', 'Trailers'], ['matatu-body-builders-in-nairobi', 'Bus & matatu bodies'], ['pickup-canopy-and-body-builders-kenya', 'Pickup canopies'],
      ['ambulance-body-builders-in-kenya', 'Ambulance conversions'],
    ] },
  { id: 'painting', name: 'Painting & Branding', hub: '/services/painting/',
    tags: /paint|spray|respray|rangi|wrap|brand|tint|sandblast/,
    pages: [
      ['car-spray-painting-nairobi', 'Car spray painting'], ['car-painting-price-in-kenya', 'Car painting prices'], ['best-car-painting-in-nairobi', 'Best car painting'], ['full-car-painting-cost-in-kenya', 'Full car painting cost'], ['full-car-respray-nairobi', 'Full car respray'], ['lorry-spray-painting-in-nairobi', 'Lorry & truck painting'],
      ['truck-fleet-branding-and-painting-kenya', 'Fleet branding'], ['car-wrapping-nairobi', 'Car wrapping'], ['car-window-tinting-nairobi', 'Window tinting'],
    ] },
  { id: 'accident', name: 'Accident Repair & Bodywork', hub: '/services/accident/',
    tags: /accident|panel|dent|bumper|chassis straight|scratch|body repair|underrun/,
    pages: [
      ['accident-repair-garage-nairobi', 'Accident repair'], ['affordable-car-body-repair-in-nairobi', 'Affordable body repair'], ['panel-beating-and-spray-painting-nairobi', 'Panel beating'], ['paintless-dent-repair-nairobi', 'Paintless dent repair'],
      ['bumper-repair-nairobi', 'Bumper repair'], ['chassis-straightening-nairobi', 'Chassis straightening'], ['car-scratch-removal-nairobi', 'Scratch removal'],
      ['accident-damaged-truck-body-repair-kenya', 'Truck body accident repair'], ['truck-chassis-straightening-nairobi', 'Truck chassis straightening'],
    ] },
  { id: 'modification', name: 'Modification & Accessories', hub: '/services/modification/',
    tags: /modif|conversion|body kit|ceramic|detail|tail lift|crane|alloy|rims|headlight|upholster|reverse camera|wrap|tint|canopy/,
    pages: [
      ['custom-body-kits-nairobi', 'Custom body kits'], ['ceramic-coating-nairobi', 'Ceramic coating'], ['car-detailing-nairobi', 'Car detailing'],
      ['truck-body-conversion-companies-kenya', 'Vehicle body conversions'], ['hydraulic-tail-lift-installation-nairobi', 'Tail lift installation'],
      ['alloy-wheel-refurbishment-nairobi', 'Alloy wheel refurbishment'], ['headlight-restoration-nairobi', 'Headlight restoration'],
    ] },
  { id: 'repair', name: 'Car Repair & Servicing', hub: '/services/repair/',
    tags: /engine|gearbox|transmission|suspension|brake|air condition|\bac\b|diagnos|servic|exhaust|overhaul|clutch|mechanic/,
    pages: [
      ['engine-overhaul-nairobi', 'Engine overhaul'], ['automatic-gearbox-repair-nairobi', 'Gearbox repair'], ['suspension-repair-nairobi', 'Suspension repair'],
      ['brake-system-repair-nairobi', 'Brake repair'], ['car-ac-repair-nairobi', 'Car AC repair'], ['car-diagnostics-nairobi', 'Car diagnostics'],
      ['full-car-service-nairobi', 'Full car service'], ['exhaust-repair-nairobi', 'Exhaust repair'],
    ] },
  { id: 'trucks', name: 'Truck Repair', hub: '/services/trucks/',
    tags: /truck|lorry|trailer|prime mover|canter|fuso|hino|scania|actros|howo|sinotruk|shacman|faw|isuzu|bus|matatu|commercial vehicle/,
    pages: [['truck-repair-nairobi', 'Truck repair'], ['truck-mechanic-nairobi', 'Truck mechanic'], ['truck-garage-nairobi', 'Truck garage'], ['truck-service-nairobi', 'Truck service'],
      ['truck-engine-overhaul-kenya', 'Engine overhaul'], ['truck-gearbox-repair-nairobi', 'Gearbox repair'], ['truck-clutch-repair-nairobi', 'Clutch repair'], ['truck-brake-repair-nairobi', 'Air brake repair'],
      ['truck-suspension-repair-nairobi', 'Suspension & leaf springs'], ['truck-differential-repair-kenya', 'Differential repair'], ['truck-diagnostics-nairobi', 'Truck diagnostics'], ['truck-electrical-repair-nairobi', 'Truck electrical'],
      ['isuzu-truck-repair-nairobi', 'Isuzu trucks'], ['canter-repair-mechanic-nairobi', 'Canter repair'], ['howo-truck-repair-kenya', 'HOWO trucks'], ['trailer-repair-nairobi', 'Trailer repair'],
      ['bus-repair-garages-in-nairobi', 'Bus repair'], ['truck-fleet-maintenance-kenya', 'Fleet maintenance']] },
  { id: 'heavy', name: 'Heavy Machinery', hub: '/services/heavy/',
    tags: /heavy machinery|heavy equipment|construction machinery|plant machinery|excavator|backhoe|jcb|loader|bulldozer|grader|forklift|undercarriage|caterpillar|komatsu|hitachi|generator|compressor|factory machine|hydraulic|crane repair|mobile crane|road roller|vibratory roller|compactor repair|skid steer|bobcat|telehandler|tractor repair|farm tractor|tractor service|final drive|swing motor|travel motor|crusher|quarry machine|plant hire/,
    pages: [['heavy-machinery-repair-nairobi', 'Heavy machinery repair'], ['excavator-repair-nairobi', 'Excavator repair'], ['backhoe-loader-repair-nairobi', 'Backhoe loader repair'],
      ['wheel-loader-repair-kenya', 'Wheel loader repair'], ['bulldozer-repair-kenya', 'Bulldozer repair'], ['motor-grader-repair-kenya', 'Motor grader repair'], ['forklift-repair-nairobi', 'Forklift repair'],
      ['hydraulic-cylinder-repair-nairobi', 'Hydraulic cylinder repair'], ['undercarriage-repair-kenya', 'Undercarriage repair'], ['heavy-equipment-engine-overhaul-kenya', 'Engine overhaul'], ['generator-repair-nairobi', 'Generator repair'],
      ['crane-repair-nairobi', 'Crane repair'], ['road-roller-repair-kenya', 'Road roller repair'], ['skid-steer-loader-repair-nairobi', 'Skid steer repair'], ['telehandler-repair-kenya', 'Telehandler repair'],
      ['farm-tractor-repair-kenya', 'Farm tractor repair'], ['hydraulic-pump-repair-nairobi', 'Hydraulic pump repair'], ['hydraulic-hose-repair-nairobi', 'Hydraulic hose repair'], ['final-drive-repair-kenya', 'Final drive repair'],
      ['industrial-compressor-repair-nairobi', 'Compressor repair'], ['factory-machine-repair-nairobi', 'Factory machine repair'], ['heavy-equipment-electrical-repair-nairobi', 'Electrical & ECU repair'], ['heavy-machinery-maintenance-contract-kenya', 'Maintenance contracts']] },
  { id: 'brands', name: 'Brand Specialists', hub: '/services/brands/', tags: /range rover|land rover|mercedes|bmw|audi|porsche|toyota|lexus|subaru|mazda|nissan|honda|volkswagen|\bvw\b|land cruiser|prado|isuzu|german|japanese|british|european/,
    pages: [['range-rover-garage-in-nairobi', 'Range Rover'], ['mercedes-benz-garage-in-nairobi', 'Mercedes-Benz'], ['bmw-garage-in-nairobi', 'BMW'], ['audi-garage-in-nairobi', 'Audi'],
      ['porsche-garage-in-nairobi', 'Porsche'], ['toyota-garage-in-nairobi', 'Toyota'], ['land-rover-garage-in-nairobi', 'Land Rover'], ['land-cruiser-garage-in-nairobi', 'Land Cruiser'],
      ['lexus-garage-in-nairobi', 'Lexus'], ['subaru-garage-in-nairobi', 'Subaru'], ['mazda-garage-in-nairobi', 'Mazda'], ['nissan-garage-in-nairobi', 'Nissan'],
      ['honda-garage-in-nairobi', 'Honda'], ['volkswagen-garage-in-nairobi', 'Volkswagen'], ['isuzu-garage-in-nairobi', 'Isuzu']],
    links: [['/garage/range-rover-specialist/', 'Range Rover & Land Rover'], ['/garage/mercedes-benz-specialist/', 'Mercedes-Benz'], ['/garage/bmw-specialist/', 'BMW'],
      ['/garage/audi-specialist/', 'Audi'], ['/garage/porsche-specialist/', 'Porsche'], ['/garage/toyota-specialist/', 'Toyota'], ['/blog/subaru-garage-in-nairobi/', 'Subaru'], ['/blog/volkswagen-garage-in-nairobi/', 'Volkswagen']] },
  { id: 'garages', name: 'Garages & Mechanics', hub: '/services/garages/', tags: /garage|mechanic|repair|workshop|auto|service cent/,
    pages: [['best-car-garage-nairobi', 'Best car garage in Nairobi'], ['garages-in-nairobi', 'Garages in Nairobi'], ['mechanics-in-nairobi', 'Mechanics in Nairobi'], ['mechanic-in-kenya', 'Mechanic in Kenya'],
      ['car-repair-in-nairobi', 'Car repair in Nairobi'], ['car-garage-near-me', 'Car garage near me'], ['car-repair-in-kenya', 'Car repair in Kenya'], ['garages-in-kenya', 'Garages in Kenya'], ['truck-garage-nairobi', 'Truck garage']],
    links: [['/garage/', 'Car garage in Nairobi'], ['/blog/mechanics-in-nairobi/', 'Mechanics in Nairobi'], ['/blog/mechanic-in-kenya/', 'Mechanic in Kenya'], ['/blog/car-repair-in-nairobi/', 'Car repair in Nairobi'],
      ['/blog/mobile-mechanic-nairobi/', 'Mobile mechanic'], ['/blog/truck-garage-nairobi/', 'Truck garage'], ['/blog/car-garage-in-westlands-nairobi/', 'Westlands'], ['/blog/car-garage-along-mombasa-road/', 'Mombasa Road']] },
  { id: 'towns', name: 'Body Builders by Town', hub: '/services/towns/',
    tags: /body builders in|body builders along|body fabrication in|fabricators in/,
    pages: [
      ['truck-body-builders-in-nairobi', 'Nairobi'], ['truck-body-builders-in-mombasa', 'Mombasa'], ['truck-body-builders-in-nakuru', 'Nakuru'],
      ['truck-body-builders-in-eldoret', 'Eldoret'], ['truck-body-builders-in-kisumu', 'Kisumu'], ['truck-body-builders-in-thika', 'Thika'],
    ] },
];

// ------------------------------------------------------------------ shared sections per group
const STEPS = {
  fabrication: [
    ['Brief and site visit', 'Tell us the chassis, the load and the route. We check the chassis, wheelbase and rated payload so the body is legal and the truck is not overloaded.'],
    ['Drawing and quotation', 'You get a dimensioned drawing and a written quote that separates materials, labour and extras such as hydraulics, lights or branding.'],
    ['Fabrication', 'We cut, weld and assemble the subframe and body in our workshop, then prime and paint it. You get progress photos on WhatsApp.'],
    ['Compliance and handover', 'We fit reflectors, lights, mudguards and underrun bars, test every moving part and help with the NTSA body inspection paperwork.'],
  ],
  painting: [
    ['Inspection', 'We check the paint depth, rust, dents and previous repairs, then agree the colour code or design with you.'],
    ['Preparation', 'Sanding, filling, rust treatment and masking take most of the time, and they decide how long the finish lasts.'],
    ['Painting or application', 'Primer, base coat and clear coat go on in a dust-controlled booth. Wraps and branding are applied on clean, degreased panels.'],
    ['Polish and handover', 'We cut and polish the new finish, check it in daylight and give you aftercare advice.'],
  ],
  accident: [
    ['Assessment', 'We inspect the visible and hidden damage, take photos and list every part and labour item.'],
    ['Quote or insurance report', 'You get a written estimate. For insurance claims we prepare the estimate and photos your assessor needs.'],
    ['Repair', 'Panel beating, parts replacement, alignment and mechanical work, followed by colour-matched spray painting.'],
    ['Quality check', 'We check panel gaps, paint match, lights, sensors and wheel alignment, then road test the vehicle.'],
  ],
  modification: [
    ['Consultation', 'We discuss what you want, show you options and explain what is legal on Kenyan roads.'],
    ['Quote', 'A written quote lists the parts, materials, labour and time. Nothing starts without your approval.'],
    ['Fitting', 'Our technicians fit, paint or apply the upgrade with the right tools and quality materials.'],
    ['Handover', 'We test everything, show you how it works and explain any care it needs.'],
  ],
  repair: [
    ['Diagnosis', 'We road test the car, scan every control module and inspect the system before naming the fault.'],
    ['Written quote', 'You get the cause, the fix, the parts and the labour in writing before any work starts.'],
    ['Repair', 'Our mechanics repair with genuine or OEM-grade parts and show you the old parts on request.'],
    ['Test and handover', 'We clear fault codes, road test the car and give you advice to prevent a repeat.'],
  ],
};
STEPS.towns = STEPS.fabrication;
STEPS.brands = STEPS.repair;
STEPS.heavy = HEAVY_STEPS;
STEPS.trucks = TRUCK_STEPS;
STEPS.garages = STEPS.repair;

const WHY = {
  fabrication: ['Built around your chassis, load and payload, not a one-size-fits-all body', 'Correct steel grades and thicknesses, with the specification written on the quote', 'Bodies built to NTSA requirements and the KS 372 body building standard', 'Branding, lights and accessories done in the same workshop', 'Repairs and modifications to existing bodies as well as new builds'],
  painting: ['Proper preparation: rust treatment, filling and sanding before any paint', 'Colour matching from your paint code for an invisible repair', 'Two-pack paints and clear coat for a finish that lasts in Kenyan sun', 'Cars, pickups, vans, buses, trucks and whole fleets', 'Photos on WhatsApp at each stage'],
  accident: ['Cash or insurance repairs, with a detailed estimate for your assessor', 'Panel beating first, so we only replace what cannot be saved', 'Colour-matched spray painting in the same workshop', 'Mechanical, electrical and alignment work after a crash', 'Cars, SUVs, pickups and trucks'],
  modification: ['Honest advice on what is legal and what adds value', 'Quality materials from known brands', 'Tidy, factory-looking finish', 'Cars, SUVs, pickups, vans and trucks', 'Clear quote and timeline before we start'],
  repair: ['Computerised diagnostics before any part is replaced', 'Genuine or OEM-grade parts', 'Written quote before work starts', 'Specialists in Toyota, Mercedes-Benz, BMW, Audi, Range Rover and Porsche', 'WhatsApp updates while your car is with us'],
};
WHY.towns = WHY.fabrication;
WHY.brands = WHY.repair;
WHY.heavy = HEAVY_WHY;
WHY.trucks = TRUCK_WHY;
WHY.garages = WHY.repair;

const TOWNS = 'Nairobi, Mombasa, Nakuru, Eldoret, Kisumu, Thika, Machakos, Nyeri, Meru, Kitengela, Athi River, Ruiru, Naivasha, Nanyuki, Kericho, Kisii, Kakamega, Bungoma, Malindi, Voi and Garissa';

// ------------------------------------------------------------------ the pages
// lead: opening paragraphs; offer: what we do; prices: [item, indicative KSh, time]; detail: [h2, html];
// tips: before you book; faq: [question, answer]
export const RICH = {
  // ---------------- Body fabrication
  'truck-body-builders-in-kenya': {
    lead: `Looking for reliable truck body builders in Kenya? Elisa Motors designs, fabricates and repairs bodies for light, medium and heavy trucks, from a 3-tonne Canter box body to a 20 m³ tipper on a 6x4 chassis. Every body is drawn around your chassis, your load and your route, so it carries more, lasts longer and passes NTSA inspection the first time.`,
    offer: ['Tipper bodies with hydraulic kits', 'Water bowsers, fuel and milk tankers', 'Exhauster and vacuum tanks', 'Box, container and curtain-sider bodies', 'Insulated and refrigerated bodies', 'Dropside, high-side, flatbed and cattle bodies', 'Trailers, subframes and wheelbase extensions', 'Repairs, refurbishment and accident damage'],
    prices: [['Dropside or flatbed body, 3–5 t truck', 'KSh 180,000 – 350,000', '1–2 weeks'], ['Steel box body, Canter / Isuzu NPR', 'KSh 250,000 – 450,000', '1–2 weeks'], ['Tipper body, Isuzu FVZ / FAW 10-wheeler', 'KSh 650,000 – 1,200,000', '2–3 weeks'], ['10,000 L water bowser, mounted', 'KSh 700,000 – 1,300,000', '2–3 weeks'], ['Insulated body, Isuzu NPR/NQR (without fridge unit)', 'KSh 600,000 – 1,100,000', '2–4 weeks']],
    detail: ['How we choose the right body for your truck', `<p>The best body is the one that matches the chassis rating. First we read the gross vehicle weight and the chassis weight, because the difference is what the body and load can legally weigh. Then we pick materials: mild steel for tough work, galvanised or aluminium where weight and rust matter, and marine plywood or chequer plate for floors.</p><p>Finally we plan the subframe. A properly mounted subframe spreads the load along the chassis rails and stops cracks, which is the most common failure we repair on cheaper builds.</p>`],
    tips: ['Bring the logbook and the chassis rating plate details to the first meeting', 'Ask for the steel thickness of the floor, sides and subframe in writing', 'Do not let a builder exceed the legal body length or overhang for your wheelbase', 'Plan branding and lights at the drawing stage so wiring is hidden'],
    faq: [['How long does it take to build a truck body in Kenya?', 'Most dropside, flatbed and box bodies take one to two weeks. Tippers, bowsers, insulated bodies and trailers take two to four weeks, depending on materials and hydraulics.'], ['Do you build bodies for all truck makes?', 'Yes. We build on Isuzu, Mitsubishi Fuso, Hino, FAW, Sinotruk Howo, Tata, Eicher, Ashok Leyland, UD, Scania, Mercedes-Benz, MAN and Volvo chassis.'], ['Will the body pass NTSA inspection?', 'We build to NTSA requirements, fit the required reflectors, lights and underrun protection, and help you with the inspection and logbook update.'], ['Can you repair or modify my existing body?', 'Yes. We repair floors, sides, doors, subframes and hydraulics, and we convert bodies, for example from dropside to box body.']],
  },
  'tipper-body-fabrication-nairobi': {
    lead: `Tipper body fabrication in Nairobi is one of our busiest jobs. We build tipper bodies for quarry, sand, ballast, murram and construction work on Canters, Isuzu FRR and FVZ, FAW, Howo, Shacman and Scania chassis, with front-end or under-body hydraulics sized for the load.`,
    offer: ['New tipper bodies from 3 m³ to 25 m³', 'Rock and quarry tippers with thick floors', 'Front-end (telescopic) and under-body hydraulic kits', 'Tailgates, hinges, locks and spreaders', 'Tipper body repairs, floor replacement and re-welding', 'Conversion of dropside or flatbed trucks to tipper'],
    prices: [['Canter / NKR tipper body, 3–5 m³', 'KSh 250,000 – 450,000', '1–2 weeks'], ['Isuzu FRR / FSR tipper body, 6–9 m³', 'KSh 450,000 – 750,000', '2 weeks'], ['10-wheeler tipper body, 16–20 m³', 'KSh 650,000 – 1,200,000', '2–3 weeks'], ['Hydraulic kit (pump, PTO, ram), supplied and fitted', 'KSh 180,000 – 450,000', '2–4 days'], ['Tipper floor replacement', 'KSh 80,000 – 220,000', '3–6 days']],
    detail: ['Steel thickness and body shape', `<p>Floor thickness decides the life of a tipper. For sand and murram we normally use 6 mm floors and 4 mm sides; for rock and quarry work 8–10 mm floors with Hardox-type wear plate where the budget allows. A U-shaped or half-round body sheds wet loads cleanly and is lighter than a square body of the same capacity.</p><p>The ram must match the body: a front-end telescopic cylinder gives a stable, high tip for long bodies, while an under-body ram suits shorter light tippers.</p>`],
    tips: ['Tell us exactly what you will carry: sand, ballast, rock or soil', 'Confirm the cubic capacity is legal for the chassis payload', 'Ask for the hydraulic ram brand and tonnage in writing', 'Grease hinges weekly and check the PTO for leaks'],
    faq: [['What size tipper body can my truck carry?', 'It depends on the chassis payload and wheelbase. As a guide, a Canter takes 3–5 m³, an Isuzu FRR 6–8 m³ and a 6x4 10-wheeler 16–20 m³. We confirm after checking your logbook.'], ['How much is a tipper body in Kenya?', 'From about KSh 250,000 for a small Canter tipper to over KSh 1,200,000 for a heavy-duty 10-wheeler body, plus the hydraulic kit if needed.'], ['Do you fit hydraulic kits?', 'Yes. We supply and fit PTOs, pumps, tanks and front-end or under-body rams, and we repair leaking cylinders.'], ['Can you convert my dropside lorry to a tipper?', 'Yes, if the chassis is strong enough. We add a subframe, hinge and ram and build a new tipping body.']],
  },
  'water-bowser-fabrication-in-kenya': {
    lead: `We fabricate water bowsers in Kenya for water vendors, county governments, construction sites, schools and farms. Tanks from 5,000 to 20,000 litres are built from mild steel or stainless steel with internal baffles, manholes, a pump and outlets, then mounted on your truck or a trailer.`,
    offer: ['Truck-mounted water bowsers 5,000–20,000 L', 'Water bowser trailers', 'Stainless steel tanks for drinking water', 'Elliptical and round tanks with surge baffles', 'Pumps, hose reels, sprinkler bars and fire-fighting outlets', 'Tank repairs, leak welding and internal coating'],
    prices: [['5,000 L steel tank, mounted', 'KSh 350,000 – 650,000', '1–2 weeks'], ['10,000 L steel tank, mounted', 'KSh 700,000 – 1,300,000', '2–3 weeks'], ['20,000 L tank on 6x4 chassis', 'KSh 1,300,000 – 2,200,000', '3–4 weeks'], ['Stainless steel upgrade', 'add 40–70%', '—'], ['Pump and sprinkler bar kit', 'KSh 90,000 – 250,000', '2–4 days']],
    detail: ['Why baffles, coating and the right chassis matter', `<p>Water surges forward when you brake. Internal baffles break up that surge, which keeps the truck stable and protects the chassis. We space them by tank length and size the manholes so the tank can be cleaned.</p><p>For drinking water the inside must be food-grade: stainless steel or a certified epoxy lining. One litre of water weighs one kilogram, so a 10,000 L bowser needs a chassis rated for at least 10 tonnes of payload plus the tank weight.</p>`],
    tips: ['Choose stainless steel or food-grade lining if you sell drinking water', 'Match the tank size to the chassis payload, not the price', 'Ask for baffle count and plate thickness on the quote', 'Flush and inspect the tank every few months'],
    faq: [['How much does a 10,000 litre water bowser cost in Kenya?', 'Fabricating and mounting a 10,000 L steel tank costs about KSh 700,000 to 1,300,000, depending on the steel, pump and accessories. The truck is separate.'], ['Which truck is best for a 10,000 L bowser?', 'An Isuzu FVR, FVZ or a similar 4x2 or 6x4 chassis with a payload of at least 10–12 tonnes.'], ['Can you build a bowser on a trailer?', 'Yes. We build single and tandem-axle bowser trailers for farms and construction sites.'], ['Do you repair leaking tanks?', 'Yes. We weld leaks, replace valves and re-line tank interiors.']],
  },
  'exhauster-truck-body-builders-in-kenya': {
    lead: `As exhauster truck body builders in Kenya, we fabricate vacuum tanks for exhauster and sewage businesses, estates, institutions and county governments. Each build includes the tank, the vacuum pump drive, valves, hoses and the safety fittings NEMA and the county expect.`,
    offer: ['Vacuum exhauster tanks 5,000–20,000 L', 'PTO-driven vacuum pump installation', 'Rear opening doors and tipping tanks for sludge', 'Hose trays, valves, sight glasses and overflow protection', 'Exhauster tank repairs and pump overhauls'],
    prices: [['6,000 L exhauster tank on Isuzu NQR/FRR', 'KSh 900,000 – 1,600,000', '2–3 weeks'], ['10,000 L exhauster on Isuzu FVR/FVZ', 'KSh 1,200,000 – 2,500,000', '3–4 weeks'], ['Vacuum pump supply and fitting', 'KSh 350,000 – 900,000', '3–5 days'], ['Tank repair and repaint', 'KSh 60,000 – 250,000', '3–7 days']],
    detail: ['What makes an exhauster tank last', `<p>An exhauster tank works under vacuum and carries corrosive waste, so plate thickness and coating matter more than on a water tank. We use thicker shell plate with stiffening rings, coat the inside against corrosion and fit a primary shut-off so liquid never reaches the pump.</p><p>The pump must suit the tank size: a pump that is too small fills slowly and wastes fuel, while one that is too large overheats on small jobs.</p>`],
    tips: ['Check county and NEMA licensing needs before you buy the truck', 'Choose a pump with a known brand and local spares', 'Ask for the shell thickness and stiffening rings on the quote', 'Wash the tank out after every day of work'],
    faq: [['How much is an exhauster truck body in Kenya?', 'The tank and pump for a 10,000 L exhauster typically cost KSh 1.2 to 2.5 million, depending on the pump and tank build. The truck is separate.'], ['Which truck is best for an exhauster business?', 'Many operators start with an Isuzu FRR or NQR for 5,000–7,000 L and move to an FVR or FVZ for 10,000 L and above.'], ['Do you install vacuum pumps?', 'Yes. We supply and fit PTO-driven vacuum pumps with all valves, hoses and safety fittings.'], ['Can you repair an old exhauster tank?', 'Yes. We repair corroded shells, doors, valves and pumps.']],
  },
  'box-body-truck-builders-in-kenya': {
    lead: `Our box body truck builders in Kenya make closed, lockable bodies for distribution, courier, furniture, beverages and general cargo. We build in steel, aluminium or composite panels on pickups, Canters, Isuzu NPR/NQR/FRR, Fuso, Hino and FAW trucks, with side doors, shelving and tail lifts as needed.`,
    offer: ['Steel and aluminium box bodies', 'Container-type cargo bodies', 'Curtain-sider bodies for fast loading', 'Courier and Luton van bodies', 'Side doors, roller shutters, shelving and tie rails', 'Tail lift and lighting installation'],
    prices: [['Steel box body, Canter / NKR', 'KSh 250,000 – 400,000', '1–2 weeks'], ['Steel box body, Isuzu NPR / NQR', 'KSh 300,000 – 480,000', '1–2 weeks'], ['Aluminium box body, Isuzu FRR / FSR', 'KSh 450,000 – 850,000', '2–3 weeks'], ['Curtain-sider body, FRR / FSR', 'KSh 500,000 – 900,000', '2–3 weeks']],
    detail: ['Steel, aluminium or composite?', `<p>Steel is the cheapest and easiest to repair, which suits rough roads and heavy general cargo. Aluminium costs more but saves several hundred kilograms, which goes straight into extra payload and lower fuel use on long routes. Composite sandwich panels are light, smooth and easy to brand.</p><p>Inside, we fit E-track or tie rails so loads cannot move, and a hardwearing floor that suits pallets or trolleys.</p>`],
    tips: ['Measure your typical load: pallets, crates or cartons', 'Decide where you need doors: rear, side or both', 'Plan shelving and tie rails before the body is built', 'Use the flat sides for branding to advertise your business'],
    faq: [['How much does a box body cost in Kenya?', 'A steel box body for a Canter or Isuzu NPR costs about KSh 250,000 to 480,000. Aluminium and larger trucks cost more.'], ['Can you add a side door?', 'Yes. We fit side doors, roller shutters and partitions to new and existing bodies.'], ['Is aluminium worth it?', 'If you run long routes or carry heavy loads near the legal limit, the weight saving usually pays back through payload and fuel.'], ['Do you install tail lifts?', 'Yes. We supply and fit hydraulic tail lifts on box bodies.']],
  },
  'refrigerated-truck-body-builders-in-kenya': {
    lead: `We are refrigerated truck body builders in Kenya for dairy, meat, fish, flowers, fresh produce, pharmaceuticals and frozen foods. We build insulated polyurethane bodies on pickups, Canters, Isuzu NPR/NQR/FRR and larger trucks, and fit the refrigeration unit that matches your temperature and route.`,
    offer: ['Insulated (chiller) bodies for 0–8 °C', 'Freezer bodies for –18 °C and below', 'Refrigerated pickup canopies', 'Fridge unit supply and installation', 'Hygienic food-grade interiors with drains', 'Repairs to panels, doors and seals'],
    prices: [['Refrigerated pickup canopy', 'KSh 250,000 – 600,000', '1–2 weeks'], ['Insulated body, Isuzu NPR / Canter', 'KSh 600,000 – 1,100,000', '2–3 weeks'], ['Insulated body, Isuzu FRR / FSR', 'KSh 900,000 – 1,600,000', '3–4 weeks'], ['Refrigeration unit, supplied and fitted', 'KSh 900,000 – 1,800,000', '3–5 days']],
    detail: ['Insulation thickness and temperature', `<p>Chilled goods such as milk and vegetables usually need 75–80 mm of polyurethane insulation. Frozen goods need 100–120 mm and tighter door seals. Thinner panels let the fridge run all day, which costs fuel and shortens its life.</p><p>Inside we use smooth, food-grade GRP surfaces with coved corners and a drain, so the body is easy to clean and passes public health inspection.</p>`],
    tips: ['Tell us the temperature you need and the longest trip', 'Choose insulation thickness for the hottest part of your route', 'Ask about a standby electric option for overnight cooling', 'Keep door openings short and check seals monthly'],
    faq: [['How much is a refrigerated truck body in Kenya?', 'An insulated body for an Isuzu NPR costs about KSh 600,000 to 1,100,000, and the refrigeration unit adds KSh 900,000 to 1,800,000.'], ['Can you convert my pickup into a refrigerated vehicle?', 'Yes. We build insulated canopies with a fridge unit for Isuzu D-Max, Toyota Hilux and similar pickups.'], ['What is the difference between insulated and refrigerated?', 'An insulated body only slows temperature change. A refrigerated body adds a cooling unit that holds the temperature.'], ['Do you repair insulated bodies?', 'Yes. We repair panels, doors, seals, floors and drains.']],
  },
  'dropside-truck-body-builders-in-kenya': {
    lead: `Dropside bodies are Kenya's most versatile lorry body. As dropside truck body builders in Kenya, we build steel and timber dropsides with fold-down sides for easy loading of building materials, produce, furniture and general goods, on everything from a Canter to a 10-wheeler.`,
    offer: ['Steel dropside bodies', 'Timber (mbao) dropside bodies', 'High-side dropsides with removable gates', 'Canvas frames and tarpaulin hooks', 'Hinges, locks and side repairs', 'Conversion of dropsides to box or tipper bodies'],
    prices: [['Dropside body, Canter / NKR', 'KSh 160,000 – 280,000', '1 week'], ['Dropside body, Isuzu NPR / NQR', 'KSh 180,000 – 320,000', '1–2 weeks'], ['Dropside body, Isuzu FRR / FSR', 'KSh 280,000 – 500,000', '1–2 weeks'], ['High-side extension and canvas frame', 'KSh 40,000 – 120,000', '2–4 days']],
    detail: ['Steel or timber sides?', `<p>Steel dropsides last longer and resist damage from rough loading, so they suit construction materials. Timber sides are lighter, cheaper to repair and popular for farm produce. Many customers choose a steel frame with timber infill to get the best of both.</p><p>Strong hinges and locks matter most, because sides are opened many times a day. We use heavy-duty hinges and anti-rattle locks.</p>`],
    tips: ['Choose the side height for your usual load', 'Ask for galvanised or well-painted hinges', 'Add a canvas frame if you carry goods that must stay dry', 'Check the locks and hinges every month'],
    faq: [['How much is a dropside body in Kenya?', 'Between about KSh 160,000 for a Canter and KSh 500,000 for an FRR or FSR, depending on materials and size.'], ['Can I have high sides on a dropside?', 'Yes. We fit removable high-side gates so you can carry bulky loads.'], ['Steel or timber dropside: which is better?', 'Steel lasts longer for building materials; timber is lighter and cheaper to repair for produce.'], ['Do you repair dropside bodies?', 'Yes. We replace sides, floors, hinges and locks.']],
  },
  'flatbed-truck-body-builders-in-kenya': {
    lead: `Flatbed truck bodies carry containers, machinery, steel, timber and vehicles. We build flatbeds in Kenya with strong cross-members, headboards, stake pockets and lashing points on light and heavy chassis, plus recovery flatbeds and car carriers.`,
    offer: ['Fixed flatbed bodies with headboards', 'Container twist-lock flatbeds', 'Recovery and car-carrier flatbeds', 'Stake pockets, side rails and lashing rings', 'Toolboxes and spare wheel carriers', 'Flatbed repairs and floor replacement'],
    prices: [['Flatbed body, light truck (3–5 t)', 'KSh 150,000 – 300,000', '1 week'], ['Flatbed body, medium truck (7–10 t)', 'KSh 250,000 – 450,000', '1–2 weeks'], ['Heavy flatbed, 6x4 chassis', 'KSh 400,000 – 700,000', '2 weeks'], ['Recovery flatbed with winch', 'KSh 450,000 – 1,200,000', '2–3 weeks']],
    detail: ['Built for lashing and point loads', `<p>A flatbed carries loads that sit on a few points, such as machinery feet or container corners. We space cross-members closely under those points and use a steel or hardwood deck that will not crack. Lashing rings are welded to the frame, not the deck, so straps hold when you brake.</p>`],
    tips: ['Tell us if you will carry containers, so we fit twist locks', 'Ask for the number and rating of lashing points', 'Add a headboard to protect the cab', 'Never exceed the legal width and overhang'],
    faq: [['How much does a flatbed body cost in Kenya?', 'From about KSh 150,000 on a light truck to KSh 700,000 for a heavy 6x4 flatbed.'], ['Can you build a recovery flatbed?', 'Yes. We build tilt and slide recovery bodies with winches for breakdown businesses.'], ['Do you fit container locks?', 'Yes. We fit twist locks for 20 ft and 40 ft containers.'], ['Can a flatbed be converted to a dropside later?', 'Yes. Stake pockets let you add removable sides.']],
  },
  'cattle-carrier-lorry-body-fabrication-nairobi': {
    lead: `We build cattle carrier lorry bodies in Nairobi for livestock traders, farmers and ranches. Our livestock bodies have high, well-ventilated sides, non-slip floors, partitions and loading ramps, so animals travel safely and arrive in good condition.`,
    offer: ['Cattle, goat and sheep bodies', 'Double-deck bodies for small stock', 'Partitions to stop animals falling', 'Non-slip floors and drainage', 'Loading ramps and rear gates', 'Removable cattle racks for dropside lorries'],
    prices: [['Cattle body, Isuzu NPR / Canter', 'KSh 200,000 – 350,000', '1–2 weeks'], ['Cattle body, Isuzu FRR / FSR', 'KSh 300,000 – 450,000', '1–2 weeks'], ['Double-deck small stock body', 'KSh 350,000 – 650,000', '2 weeks'], ['Removable cattle rack', 'KSh 60,000 – 150,000', '3–5 days']],
    detail: ['Animal welfare and safety', `<p>Animals need airflow, grip and space. We build sides tall enough to stop jumping, leave ventilation gaps that do not trap legs, and use ribbed or rubber-matted floors that drain. Partitions keep animals from crowding to one end when you brake, which also keeps the truck stable.</p>`],
    tips: ['Tell us which animals you carry and how many', 'Ask for partitions on longer bodies', 'Wash and disinfect the body after each trip', 'Check local movement permit rules before transporting livestock'],
    faq: [['How much is a cattle body in Kenya?', 'About KSh 200,000 to 450,000 depending on the truck size, with double-deck bodies costing more.'], ['Can you add a cattle rack to my dropside?', 'Yes. We make removable racks that bolt onto dropside bodies.'], ['Do you build goat and sheep carriers?', 'Yes. Double-deck bodies carry more small stock safely.'], ['How long does it take?', 'Usually one to two weeks.']],
  },
  'trailer-manufacturers-in-kenya': {
    lead: `Elisa Motors fabricates and refurbishes trailers in Kenya: flatbed and skeletal semi-trailers, low-beds, tipping trailers, bowser trailers and farm trailers. We build to the load and axle limits so your trailer works hard and stays legal on Kenyan roads.`,
    offer: ['Flatbed and skeletal semi-trailers', 'Low-bed trailers for machinery', 'Tipping and side-tipping trailers', 'Water bowser trailers', 'Farm and tractor trailers', 'Trailer refurbishment, axles, brakes and wiring'],
    prices: [['Farm / tractor trailer', 'KSh 250,000 – 650,000', '1–2 weeks'], ['Skeletal semi-trailer, 3-axle', 'KSh 1,500,000 – 2,500,000', '3–5 weeks'], ['Flatbed semi-trailer, 3-axle', 'KSh 1,800,000 – 3,200,000', '3–5 weeks'], ['Trailer refurbishment', 'KSh 150,000 – 600,000', '1–3 weeks']],
    detail: ['Axle loads and brakes', `<p>Kenya enforces strict axle load limits at weighbridges. We design the trailer so the load spreads correctly across the kingpin and axles, and we fit the right brakes, suspension and lighting for the gross weight. That keeps you out of weighbridge fines and protects the tractor unit.</p>`],
    tips: ['Tell us the heaviest load and the tractor unit model', 'Ask for axle brand and suspension type in writing', 'Check brakes and wiring before every long trip', 'Refurbishing a sound old trailer can save a lot over buying new'],
    faq: [['How much is a semi-trailer in Kenya?', 'A 3-axle skeletal or flatbed semi-trailer typically costs KSh 1.5 to 3.2 million depending on the axles and steel.'], ['Do you refurbish trailers?', 'Yes. We repair frames, replace floors, axles, brakes and wiring, and repaint.'], ['Can you build a tractor trailer for my farm?', 'Yes. We build tipping and fixed farm trailers of different sizes.'], ['Do you build bowser trailers?', 'Yes. We build single and tandem-axle water bowser trailers.']],
  },
  'matatu-body-builders-in-nairobi': {
    lead: `We work as matatu and bus body builders in Nairobi, building and refurbishing bodies for 14-seaters, 25 to 33-seaters, school buses and staff buses. Our team handles the structure, seats, windows, interior and the bright paint and graphics matatu owners want.`,
    offer: ['Bus and minibus body building', 'School and staff bus bodies', 'Body refurbishment and rust repair', 'Seat fitting, upholstery and interiors', 'Matatu graffiti, paint and branding', 'Windows, doors and roof hatches'],
    prices: [['Matatu body refurbishment', 'KSh 150,000 – 600,000', '1–3 weeks'], ['Seats and interior upgrade', 'KSh 80,000 – 350,000', '1–2 weeks'], ['Matatu paint and graphics', 'KSh 120,000 – 450,000', '1–2 weeks'], ['33-seater bus body, new', 'KSh 2,500,000 – 4,500,000', '6–10 weeks']],
    detail: ['Safety rules for PSV bodies', `<p>Public service vehicles must meet NTSA rules on seating, emergency exits, speed governors, seatbelts and the yellow line. We build and refurbish to those rules so your vehicle passes inspection. Good PSV bodies also use rust-proofed steel and well-sealed windows, because a leaking, rattling matatu loses passengers.</p>`],
    tips: ['Confirm seating capacity rules for your chassis with NTSA', 'Plan graphics and paint together with bodywork to save time', 'Ask for rust treatment on all hidden sections', 'Inspect seat mounts and handrails regularly'],
    faq: [['Do you build new bus bodies?', 'Yes. We build minibus and bus bodies on suitable chassis, as well as refurbishing existing ones.'], ['Can you paint matatu graffiti?', 'Yes. We do full paint, airbrush art and vinyl graphics.'], ['Will my matatu pass NTSA inspection?', 'We build to NTSA PSV requirements and fit seatbelts and the required safety items.'], ['How long does refurbishment take?', 'One to three weeks depending on the work.']],
  },
  'pickup-canopy-and-body-builders-kenya': {
    lead: `Turn your pickup into a working vehicle. We are pickup canopy and body builders in Kenya for Toyota Hilux, Isuzu D-Max, Nissan Navara, Ford Ranger, Mitsubishi L200 and Toyota Land Cruiser pickups: steel and aluminium canopies, refrigerated canopies, service bodies and dropside trays.`,
    offer: ['Steel and aluminium canopies', 'Refrigerated and insulated canopies', 'Utility and service bodies with toolboxes', 'Dropside and flatbed trays', 'Roof racks, ladder racks and bull bars', 'Canopy repairs and locks'],
    prices: [['Steel canopy', 'KSh 45,000 – 120,000', '3–7 days'], ['Aluminium canopy', 'KSh 90,000 – 220,000', '1 week'], ['Utility service body', 'KSh 150,000 – 400,000', '1–2 weeks'], ['Refrigerated canopy with fridge unit', 'KSh 250,000 – 600,000', '1–2 weeks']],
    detail: ['Keep within the pickup payload', `<p>Most double-cab pickups carry around one tonne. A heavy steel canopy can take 150 kg of that, so for heavy daily loads we recommend aluminium. We seal canopies against dust, which is the biggest complaint on Kenyan rural roads, and fit locks that will not rattle loose.</p>`],
    tips: ['Choose aluminium if you carry near-full loads', 'Ask for dust seals and drain holes', 'Plan toolboxes around the tools you carry', 'Check canopy bolts after the first 500 km'],
    faq: [['How much is a pickup canopy in Kenya?', 'Steel canopies start around KSh 45,000; aluminium canopies cost about KSh 90,000 to 220,000.'], ['Can you make a refrigerated canopy?', 'Yes. We build insulated canopies and fit a fridge unit for meat, dairy and produce.'], ['Do you build service bodies?', 'Yes. We build utility bodies with lockable toolboxes for technicians and contractors.'], ['Which pickups do you work on?', 'Hilux, D-Max, Navara, Ranger, L200, Land Cruiser pickups and others.']],
  },
  'ambulance-body-builders-in-kenya': {
    lead: `We are ambulance body builders in Kenya for hospitals, counties, NGOs and private ambulance services. We convert Toyota Land Cruiser 78/79, Toyota Hiace, Nissan and Isuzu D-Max vehicles into patient transport and emergency ambulances with medical-grade interiors.`,
    offer: ['Basic patient transport conversions', 'Emergency (advanced) ambulance conversions', 'Stretcher mounts, attendant seats and cabinets', 'Oxygen piping, lighting and power points', 'Sirens, beacons and ambulance livery', 'Refurbishment of old ambulances'],
    prices: [['Basic ambulance conversion, Hiace', 'KSh 600,000 – 1,200,000', '3–5 weeks'], ['Land Cruiser 79 ambulance conversion', 'KSh 900,000 – 2,000,000', '4–6 weeks'], ['Advanced emergency fit-out', 'KSh 1,500,000 – 3,000,000', '5–8 weeks'], ['Livery, lights and sirens', 'KSh 80,000 – 250,000', '3–5 days']],
    detail: ['A clean, safe working space', `<p>An ambulance interior must be easy to disinfect and safe in a crash. We use seamless, washable floors and wall linings, rounded edges, secured cabinets and crash-rated stretcher mounts. Electrical and oxygen systems are installed to medical standards and labelled for the crew.</p>`],
    tips: ['Decide between patient transport and emergency use first', 'List the equipment you will carry so cabinets fit it', 'Ask about Ministry of Health and NTSA requirements', 'Service lights, sirens and oxygen fittings regularly'],
    faq: [['How much does an ambulance conversion cost in Kenya?', 'From about KSh 600,000 for a basic Hiace conversion to KSh 3 million for an advanced emergency fit-out.'], ['Which vehicles can you convert?', 'Toyota Land Cruiser 78/79, Hiace, Nissan Urvan, Isuzu D-Max and similar vehicles.'], ['Do you supply medical equipment?', 'We fit stretcher mounts, oxygen systems and cabinets; specialist medical equipment can be sourced on request.'], ['Can you refurbish an old ambulance?', 'Yes. We replace interiors, lights and livery and repair the body.']],
  },

  // ---------------- Painting & branding
  'car-spray-painting-nairobi': {
    lead: `Our car spray painting service in Nairobi covers everything from a single scratched panel to a complete colour change. We prepare every panel properly, match your paint code and finish with a two-pack clear coat, so the result looks factory-new and lasts in the Kenyan sun.`,
    offer: ['Single panel and bumper painting', 'Partial and full resprays', 'Colour changes', 'Metallic and pearl colour matching', 'Rust treatment before painting', 'Cut and polish after painting'],
    prices: [['One panel (door, fender, bonnet)', 'KSh 6,000 – 15,000', '1–2 days'], ['Bumper repair and paint', 'KSh 8,000 – 25,000', '1–2 days'], ['Partial respray', 'KSh 15,000 – 50,000', '2–4 days'], ['Full respray, saloon / hatchback', 'KSh 60,000 – 120,000', '1–2 weeks'], ['Full respray, SUV / pickup', 'KSh 90,000 – 180,000', '1–2 weeks']],
    detail: ['Why preparation decides the finish', `<p>Cheap paint jobs peel or fade within months because the panel was not prepared. We remove rust, fill and block-sand dents, then apply primer, base coat and clear coat in a controlled booth. For metallic colours we spray test cards and blend into neighbouring panels, so the repair cannot be seen from any angle.</p>`],
    tips: ['Find your paint code on the door pillar sticker', 'Ask whether the quote includes clear coat and polishing', 'Avoid washing a freshly painted car with harsh soaps for two weeks', 'Park in shade where you can to protect the clear coat'],
    faq: [['How much does car spray painting cost in Nairobi?', 'About KSh 6,000 to 15,000 per panel, and KSh 60,000 to 180,000 for a full respray depending on the car size and paint.'], ['How long does spray painting take?', 'One or two days for a panel, and one to two weeks for a full respray.'], ['Can you match metallic paint?', 'Yes. We mix from your paint code, spray test cards and blend into adjacent panels.'], ['Do you paint for insurance claims?', 'Yes. We repair and paint insurance jobs and give your assessor a detailed estimate.']],
  },
  'full-car-respray-nairobi': {
    lead: `A full car respray in Nairobi brings tired, faded or patchy paint back to life, or changes the colour completely. We strip, repair and prepare the whole car before painting it in a booth with two-pack paint and clear coat.`,
    offer: ['Same-colour full resprays', 'Complete colour changes, including door shuts', 'Faded and peeling clear coat repair', 'Rust and dent repair before painting', 'Matte, metallic and pearl finishes'],
    prices: [['Hatchback (Vitz, Demio, Fit)', 'KSh 60,000 – 100,000', '7–10 days'], ['Saloon / estate (Axio, Fielder, Premio)', 'KSh 70,000 – 120,000', '7–10 days'], ['SUV (Harrier, Forester, CX-5)', 'KSh 90,000 – 160,000', '10–14 days'], ['Large SUV / pickup (Prado, Land Cruiser, Hilux)', 'KSh 120,000 – 200,000', '10–14 days']],
    detail: ['What a proper full respray includes', `<p>We remove lights, badges and trims rather than masking around them, repair dents and rust, sand the old paint down and prime. Then base coat and two to three coats of clear go on, followed by cutting and polishing. A colour change costs more because door shuts, the engine bay edges and the boot opening must be painted too.</p>`],
    tips: ['Tell NTSA of a colour change so your logbook matches', 'Ask whether trims will be removed or masked', 'Compare quotes on preparation work, not just price', 'Wax the new paint after the first month'],
    faq: [['How much is a full car respray in Kenya?', 'From about KSh 60,000 for a small hatchback to KSh 200,000 for a large SUV or pickup.'], ['How long does a full respray take?', 'Usually seven to fourteen days, depending on the car and the bodywork needed.'], ['Do I need to tell NTSA if I change colour?', 'Yes. The logbook should show the new colour, and we can advise on the process.'], ['Will a respray increase my car value?', 'A quality respray in the original colour usually helps resale; poor work lowers it.']],
  },
  'lorry-spray-painting-in-nairobi': {
    lead: `Lorry spray painting in Nairobi needs space, the right paints and experience with big panels. We paint cabs, bodies, chassis and tanks on lorries, trucks, buses and trailers, and we add fleet colours and branding in the same visit.`,
    offer: ['Cab resprays', 'Body and tank painting', 'Chassis sandblasting and painting', 'Rust removal and treatment', 'Fleet colours and logos', 'Reflective tape and markings'],
    prices: [['Cab respray, light truck', 'KSh 40,000 – 90,000', '3–5 days'], ['Cab respray, heavy truck', 'KSh 70,000 – 150,000', '4–7 days'], ['Full lorry respray (cab and body)', 'KSh 120,000 – 350,000', '1–2 weeks'], ['Chassis sandblast and paint', 'KSh 50,000 – 150,000', '3–5 days']],
    detail: ['Paints that survive commercial use', `<p>Trucks face mud, stones, diesel and constant sun. We use industrial primers and two-pack topcoats on cabs and bodies, and epoxy or chassis black on frames after sandblasting. That combination stops rust coming back under the paint, which is the main problem with quick roadside paint jobs.</p>`],
    tips: ['Plan painting with body repairs to save downtime', 'Sandblast the chassis if rust is flaking', 'Add your company name and number while it is being painted', 'Fit reflective tape to stay NTSA compliant'],
    faq: [['How much does it cost to paint a lorry in Nairobi?', 'A cab respray costs about KSh 40,000 to 150,000, and a full lorry respray KSh 120,000 to 350,000.'], ['Do you sandblast truck chassis?', 'Yes. We sandblast, prime and paint chassis to stop rust.'], ['Can you paint a whole fleet?', 'Yes. We schedule fleet trucks so only a few are off the road at a time.'], ['Do you add logos?', 'Yes. We add painted or vinyl logos, numbers and reflective markings.']],
  },
  'truck-fleet-branding-and-painting-kenya': {
    lead: `Fleet branding turns every truck into a moving billboard. We do truck fleet branding and painting in Kenya for distributors, transporters, schools and NGOs, using painted liveries, cut vinyl and printed wraps that stay sharp on the road.`,
    offer: ['Corporate colour resprays', 'Printed vinyl wraps for box bodies', 'Cut vinyl logos, numbers and contacts', 'Reflective tape and safety markings', 'Brand rollouts across whole fleets', 'Removal of old branding'],
    prices: [['Doors and contacts (cut vinyl)', 'KSh 8,000 – 25,000', '1 day'], ['Box body printed branding, light truck', 'KSh 25,000 – 70,000', '1–2 days'], ['Box body printed branding, heavy truck', 'KSh 60,000 – 140,000', '2–3 days'], ['Full livery respray', 'KSh 120,000 – 350,000', '1–2 weeks']],
    detail: ['Consistent branding across a fleet', `<p>We create one template for each vehicle type, so a logo sits in the same place on every truck. Printed vinyl uses laminated, UV-resistant material that lasts three to five years outdoors. For long-term liveries we paint the base colour and add vinyl graphics on top, which is easier to update later.</p>`],
    tips: ['Send us your logo in vector format (AI, EPS, PDF or SVG)', 'Keep contact numbers large enough to read from a car', 'Brand new bodies before they go into service', 'Ask for laminated vinyl for long life'],
    faq: [['How much is truck branding in Kenya?', 'From about KSh 8,000 for door logos to KSh 140,000 for full printed branding on a heavy truck body.'], ['How long does vinyl branding last?', 'Good laminated vinyl lasts three to five years outdoors.'], ['Can you remove old branding?', 'Yes. We remove old vinyl and clean adhesive before new branding.'], ['Do you do whole fleets?', 'Yes. We plan rollouts to keep most of your fleet working.']],
  },
  'car-wrapping-nairobi': {
    lead: `Car wrapping in Nairobi changes your car colour without paint, protects the original finish and can be removed later. We apply full and partial wraps in gloss, matte, satin, carbon and chrome finishes, plus roof wraps, chrome delete and commercial branding.`,
    offer: ['Full colour change wraps', 'Roof, bonnet and mirror wraps', 'Chrome delete (blackout trims)', 'Carbon fibre and matte finishes', 'Printed commercial wraps', 'Wrap removal'],
    prices: [['Roof or bonnet wrap', 'KSh 10,000 – 25,000', '1 day'], ['Chrome delete', 'KSh 10,000 – 35,000', '1 day'], ['Full wrap, small car', 'KSh 100,000 – 180,000', '3–5 days'], ['Full wrap, SUV', 'KSh 150,000 – 350,000', '4–6 days']],
    detail: ['Wrap or paint?', `<p>A good wrap costs less than a quality colour-change respray, protects the paint underneath and can be removed when you sell the car. It lasts about three to five years. Wraps need a sound paint surface, so we repair chips and clean every panel before applying cast vinyl with heat for clean edges.</p>`],
    tips: ['Tell NTSA about a full colour change wrap', 'Ask which vinyl brand and film type will be used', 'Hand wash, do not use brush car washes', 'Fix paint chips before wrapping'],
    faq: [['How much is a full car wrap in Nairobi?', 'About KSh 100,000 to 350,000 depending on the car size and vinyl type.'], ['Does wrapping damage the paint?', 'No, if the paint is original and the wrap is removed correctly. It protects the paint.'], ['How long does a wrap last?', 'About three to five years with proper care.'], ['Can you wrap just the roof?', 'Yes. Roof, bonnet and mirror wraps are popular.']],
  },
  'car-window-tinting-nairobi': {
    lead: `Car window tinting in Nairobi keeps your cabin cooler, protects the interior from UV and adds privacy. We fit quality dyed, carbon and nano-ceramic films to the shades allowed in Kenya, cut precisely for your car.`,
    offer: ['Nano-ceramic heat-rejection films', 'Carbon and dyed films', 'Windscreen visor strips', 'Old tint removal', 'Building and office tinting on request'],
    prices: [['Standard dyed film, saloon', 'KSh 6,000 – 10,000', '2–3 hours'], ['Carbon film, saloon / SUV', 'KSh 10,000 – 18,000', '2–4 hours'], ['Nano-ceramic film, SUV', 'KSh 15,000 – 35,000', '3–4 hours'], ['Old tint removal', 'KSh 2,000 – 5,000', '1–2 hours']],
    detail: ['Legal shades and heat rejection', `<p>Kenyan traffic rules limit how dark tint can be, especially on the windscreen and front side windows, and police do check. We advise a legal shade before fitting. If heat is your main concern, a light ceramic film rejects more heat than a dark cheap film, without hurting visibility at night.</p>`],
    tips: ['Ask what shade is legal for each window', 'Choose ceramic film for heat, not just darkness', 'Do not roll windows down for three days after fitting', 'Clean tinted windows with a soft cloth and no ammonia'],
    faq: [['How much is window tinting in Nairobi?', 'From about KSh 6,000 for standard film to KSh 35,000 for nano-ceramic film on an SUV.'], ['Is window tinting legal in Kenya?', 'Yes, within limits. Very dark tints, especially on the windscreen and front windows, can attract fines.'], ['How long does tinting take?', 'Two to four hours for most cars.'], ['Do you remove old tint?', 'Yes, including the glue left behind.']],
  },

  // ---------------- Accident repair & bodywork
  'accident-repair-garage-nairobi': {
    lead: `Had an accident? Our accident repair garage in Nairobi repairs everything from bumper scrapes to major collision damage: panel beating, parts replacement, chassis alignment, mechanical repairs and colour-matched spray painting, for insurance claims or cash.`,
    offer: ['Insurance and cash accident repairs', 'Panel beating and panel replacement', 'Chassis and frame straightening', 'Suspension, radiator and mechanical repairs', 'Airbag, sensor and electrical repairs', 'Colour-matched spray painting'],
    prices: [['Minor accident (bumper, one panel)', 'KSh 10,000 – 40,000', '1–3 days'], ['Moderate front or rear damage', 'KSh 40,000 – 150,000', '4–10 days'], ['Major collision repair', 'KSh 150,000 – 600,000+', '2–4 weeks'], ['Chassis straightening', 'KSh 25,000 – 80,000', '2–5 days']],
    detail: ['Insurance claims made easier', `<p>After an accident, report it to the police and your insurer, then bring the car for assessment. We photograph the damage, list every part and labour item and give your insurer's assessor a clear estimate. Once approved, we repair and keep you updated with photos. For cash jobs, the same detailed quote lets you decide what to repair now and what can wait.</p>`],
    tips: ['Take photos at the scene and get a police abstract', 'Do not drive a car with radiator or steering damage', 'Ask whether parts will be new, used or repaired', 'Check panel gaps and paint in daylight on collection'],
    faq: [['How much does accident repair cost in Nairobi?', 'Minor damage often costs KSh 10,000 to 40,000; major collisions can exceed KSh 150,000 depending on parts.'], ['Do you work with insurance companies?', 'Yes. Tell us your insurer when you book and we prepare the estimate and photos for the assessor.'], ['How long does accident repair take?', 'From one day for minor damage to two to four weeks for major repairs or when parts must be imported.'], ['Can you repair hidden damage?', 'Yes. We check the chassis, suspension and sensors, not just the panels.']],
  },
  'panel-beating-and-spray-painting-nairobi': {
    lead: `Our panel beating and spray painting in Nairobi restores dented, creased and scratched bodywork. Skilled panel beaters reshape the metal so you only pay for new parts when a panel truly cannot be saved, and our paint shop matches the colour perfectly.`,
    offer: ['Dent and crease repair', 'Panel replacement and welding', 'Rust repair', 'Bumper and plastic repair', 'Colour-matched painting', 'Cut and polish'],
    prices: [['Small dent, beat and paint', 'KSh 5,000 – 12,000', '1 day'], ['Door or fender panel beating and paint', 'KSh 10,000 – 25,000', '1–3 days'], ['Rust repair per section', 'KSh 8,000 – 30,000', '2–4 days'], ['Side of car, beat and paint', 'KSh 35,000 – 80,000', '4–7 days']],
    detail: ['Repair or replace?', `<p>A skilled panel beater can save most dented panels, which is cheaper and keeps the original factory metal. We replace panels only when the metal is torn, badly stretched or rusted through, or when a new part costs less than the labour. Either way, the quote shows you both options.</p>`],
    tips: ['Ask whether the panel will be repaired or replaced', 'Treat rust early before it spreads', 'Check the colour match in sunlight', 'Keep the invoice for resale and insurance'],
    faq: [['How much is panel beating in Nairobi?', 'From about KSh 5,000 for a small dent to KSh 80,000 for a full side of the car.'], ['Do you repair plastic bumpers?', 'Yes. We weld and refinish cracked plastic bumpers.'], ['Will the colour match?', 'Yes. We mix from your paint code and blend into nearby panels.'], ['How long does it take?', 'One day for small dents up to a week for larger repairs.']],
  },
  'paintless-dent-repair-nairobi': {
    lead: `Paintless dent repair (PDR) in Nairobi removes dings, door dents and hail damage without filler or paint. Our technicians massage the metal back into shape from behind the panel, so your original factory paint stays intact.`,
    offer: ['Door dings and car park dents', 'Hail damage repair', 'Soft creases on doors and fenders', 'Bonnet and roof dents', 'Pre-sale cosmetic touch-ups'],
    prices: [['Small ding (coin size)', 'KSh 3,000 – 6,000', '1 hour'], ['Medium dent (palm size)', 'KSh 6,000 – 12,000', '1–3 hours'], ['Large soft dent', 'KSh 10,000 – 20,000', 'half day'], ['Hail damage, whole car', 'KSh 30,000 – 120,000', '1–3 days']],
    detail: ['When PDR works and when it does not', `<p>PDR works when the paint is not cracked and the metal is not stretched or sharply creased. It is faster and cheaper than beating and painting and keeps original paint, which helps resale value. If the paint is cracked or the dent is on a sharp body line, we recommend traditional panel beating and tell you why.</p>`],
    tips: ['Repair dents early before the paint cracks', 'Keep original paint for better resale value', 'Ask for a PDR assessment before booking paint work', 'Check the panel under strong light after repair'],
    faq: [['What is paintless dent repair?', 'A way of pushing dents out from behind the panel without filler or paint, keeping the original finish.'], ['How much does PDR cost in Nairobi?', 'From about KSh 3,000 for a small ding to KSh 20,000 for a large soft dent.'], ['Can every dent be fixed without paint?', 'No. Cracked paint, stretched metal and sharp creases need panel beating and paint.'], ['How long does it take?', 'Most dents take one to three hours.']],
  },
  'bumper-repair-nairobi': {
    lead: `Cracked, scraped or loose bumper? Our bumper repair service in Nairobi welds plastic, replaces broken clips and brackets and refinishes the bumper in your exact colour, usually the same or next day.`,
    offer: ['Plastic bumper welding', 'Scuff and scratch repair', 'Bracket and clip replacement', 'Bumper painting', 'New bumper supply and fitting', 'Parking sensor refitting'],
    prices: [['Scuff repair and paint', 'KSh 6,000 – 12,000', 'same day'], ['Crack welding and paint', 'KSh 8,000 – 20,000', '1–2 days'], ['Brackets and clips', 'KSh 2,000 – 8,000', '1–2 hours'], ['New bumper supplied, painted and fitted', 'KSh 15,000 – 60,000+', '1–3 days']],
    detail: ['Repairing saves money', `<p>Most bumpers are plastic and can be welded with matching filler rods, reinforced from behind and painted. That costs far less than a new genuine bumper. We replace bumpers when mounting points are missing or the plastic is shattered, and we refit parking sensors so they work correctly.</p>`],
    tips: ['Check the parking sensors still work after repair', 'Ask about repair before buying a new bumper', 'Fix loose bumpers early before clips break', 'Match the colour from your paint code'],
    faq: [['How much does bumper repair cost in Nairobi?', 'About KSh 6,000 to 20,000 for repair and paint; a new bumper costs more.'], ['Can a cracked bumper be repaired?', 'Yes, most cracks can be plastic welded and painted.'], ['How long does it take?', 'Often the same day or next day.'], ['Do you refit parking sensors?', 'Yes.']],
  },
  'chassis-straightening-nairobi': {
    lead: `After a serious accident the chassis or monocoque can bend, which upsets wheel alignment, panel gaps and safety. Our chassis straightening service in Nairobi measures the frame against factory points and pulls it back into shape on a frame machine.`,
    offer: ['Chassis and frame measuring', 'Straightening on a frame machine', 'Monocoque and subframe repair', 'Chassis leg and rail replacement', 'Wheel alignment after straightening'],
    prices: [['Chassis check and measurement', 'KSh 3,000 – 8,000', '1–2 hours'], ['Light straightening', 'KSh 25,000 – 50,000', '1–3 days'], ['Heavy straightening with rail repair', 'KSh 50,000 – 150,000', '3–7 days']],
    detail: ['Signs your chassis is bent', `<p>A car that pulls to one side, wears tyres unevenly, has uneven panel gaps or doors that do not close well may have a bent chassis. We measure key points under the car and compare them with factory dimensions, then pull the frame back in controlled stages. Alignment is checked after the repair.</p>`],
    tips: ['Have the chassis checked after any major impact', 'Uneven tyre wear can mean a bent frame', 'Insist on measurement before and after', 'Do a wheel alignment after straightening'],
    faq: [['How much is chassis straightening in Nairobi?', 'About KSh 25,000 to 150,000 depending on the damage.'], ['How do I know my chassis is bent?', 'Pulling, uneven tyre wear, poor panel gaps and doors that do not close properly are common signs.'], ['Is a straightened chassis safe?', 'Yes, when it is measured and repaired correctly back to factory dimensions.'], ['Do you straighten truck chassis?', 'Yes, see our truck chassis straightening service.']],
  },
  'car-scratch-removal-nairobi': {
    lead: `Car scratch removal in Nairobi, from light swirl marks to deep key scratches. We machine-polish surface scratches away and touch up or repaint deeper ones, so your paint looks clean again.`,
    offer: ['Swirl mark and haze removal', 'Light scratch polishing', 'Deep scratch touch-up and paint', 'Key scratch repair', 'Paint correction before ceramic coating'],
    prices: [['Light scratch polish, one panel', 'KSh 2,500 – 6,000', '1–2 hours'], ['Deep scratch repair and paint, one panel', 'KSh 6,000 – 15,000', '1–2 days'], ['Full paint correction', 'KSh 15,000 – 40,000', '1–2 days']],
    detail: ['How deep is the scratch?', `<p>Run a fingernail across it. If your nail does not catch, the scratch is in the clear coat and can usually be polished out. If it catches, the scratch has reached the colour or primer and needs touch-up or panel painting. We test on the car and quote the right repair.</p>`],
    tips: ['Use the fingernail test to judge depth', 'Avoid brush car washes that cause swirls', 'Protect corrected paint with wax or ceramic coating', 'Repair deep scratches early to stop rust'],
    faq: [['How much is scratch removal in Nairobi?', 'From about KSh 2,500 per panel for polishing to KSh 15,000 for a deep scratch that needs paint.'], ['Can all scratches be polished out?', 'No. Scratches through the clear coat need paint.'], ['How long does it take?', 'One to two hours for polishing; a day or two for paint.'], ['What is paint correction?', 'Machine polishing in stages to remove swirls and scratches from the whole car.']],
  },
  'accident-damaged-truck-body-repair-kenya': {
    lead: `We repair accident-damaged truck bodies in Kenya: crushed box bodies, bent tipper bodies, damaged tanks, cabs, bumpers, underrun bars and chassis. Our fabrication team works alongside our mechanics, so your truck goes back to work fast.`,
    offer: ['Box body and container panel repair', 'Tipper body straightening and welding', 'Tank dent repair and leak welding', 'Cab panel beating and painting', 'Bumpers, underrun bars and mudguards', 'Chassis straightening'],
    prices: [['Cab panel beating and paint', 'KSh 30,000 – 150,000', '3–7 days'], ['Box body side repair', 'KSh 40,000 – 200,000', '3–10 days'], ['Tipper body straightening', 'KSh 50,000 – 250,000', '4–10 days'], ['Truck chassis straightening', 'KSh 60,000 – 250,000', '3–10 days']],
    detail: ['Getting your truck back on the road', `<p>Downtime costs money, so we assess quickly and give a staged plan: what must be fixed to make the truck safe and legal, and what can be done later. For insurance claims we prepare the estimate and photos for the assessor. We also repaint and rebrand so the truck looks right after the repair.</p>`],
    tips: ['Report the accident to police and your insurer quickly', 'Check the chassis and subframe, not just the body', 'Ask for a staged repair plan to reduce downtime', 'Replace damaged reflectors and lights before driving'],
    faq: [['Do you repair accident-damaged trucks for insurance?', 'Yes. We prepare estimates and photos for your insurer and repair once approved.'], ['How long does truck body repair take?', 'Three days to two weeks depending on damage and parts.'], ['Can you fix a crushed box body?', 'Yes. We straighten or replace frames and panels and refit doors.'], ['Do you repaint and rebrand after repair?', 'Yes.']],
  },
  'truck-chassis-straightening-nairobi': {
    lead: `A bent truck chassis causes tyre wear, steering problems and cracks that spread. Our truck chassis straightening service in Nairobi measures and straightens bent rails on lorries, tippers, trailers and buses, and repairs cracked chassis properly.`,
    offer: ['Chassis measurement and alignment check', 'Cold straightening of bent rails', 'Crack repair with fishplates', 'Cross-member replacement', 'Wheelbase extension and shortening', 'Axle alignment'],
    prices: [['Chassis inspection', 'KSh 5,000 – 10,000', '2–3 hours'], ['Rail straightening', 'KSh 60,000 – 180,000', '3–7 days'], ['Crack repair with fishplates', 'KSh 25,000 – 90,000', '1–3 days'], ['Cross-member replacement', 'KSh 20,000 – 60,000 each', '1–2 days']],
    detail: ['Why cracks come back', `<p>Welding a chassis crack without reinforcement only moves the crack along the rail. We drill crack stoppers, weld with the right procedure and add fishplates that spread the load. Most cracks are caused by overloading or a poorly mounted body subframe, so we check that too.</p>`],
    tips: ['Never ignore a cracked chassis rail', 'Check the subframe mounting if cracks keep returning', 'Avoid heating chassis steel to bend it', 'Align axles after straightening'],
    faq: [['How much does truck chassis straightening cost?', 'About KSh 60,000 to 180,000 for straightening, depending on the damage.'], ['Can a cracked truck chassis be repaired?', 'Yes, with correct welding and fishplate reinforcement.'], ['Do you extend wheelbases?', 'Yes, to suit new bodies, within legal limits.'], ['Why does my chassis keep cracking?', 'Usually overloading or a poorly mounted body; we check both.']],
  },

  // ---------------- Modification & accessories
  'custom-body-kits-nairobi': {
    lead: `Custom body kits in Nairobi give your car a sportier, wider or more aggressive look. We supply, fit and paint front lips, side skirts, diffusers, spoilers, wide-body arches and full kits for Japanese and German cars.`,
    offer: ['Front lips, side skirts and rear diffusers', 'Spoilers and wings', 'Wide-body fender flares', 'Facelift conversions', 'Fibreglass and carbon fibre parts', 'Paint matching and fitting'],
    prices: [['Front lip or spoiler, fitted and painted', 'KSh 12,000 – 40,000', '1–2 days'], ['Full body kit, fibreglass, fitted and painted', 'KSh 50,000 – 120,000', '4–7 days'], ['Carbon fibre parts', 'KSh 30,000 – 250,000', '2–5 days'], ['Facelift conversion', 'KSh 80,000 – 300,000', '1–2 weeks']],
    detail: ['Fit and finish make the kit', `<p>Cheap kits often need hours of trimming to fit. We test fit every part, adjust it, then fix it with proper brackets and adhesive, not just screws. After painting, panel gaps should look factory. We also advise on ground clearance, because very low kits scrape on Kenyan bumps.</p>`],
    tips: ['Check ground clearance for your daily roads', 'Choose a kit made for your exact model year', 'Paint the kit with the car colour code', 'Keep modifications within traffic rules'],
    faq: [['How much is a body kit in Nairobi?', 'About KSh 50,000 to 120,000 for a fitted and painted fibreglass kit; carbon fibre costs more.'], ['Do you source body kits?', 'Yes. We source kits for popular Japanese and German models.'], ['Will a body kit affect my insurance?', 'Tell your insurer about modifications so your cover remains valid.'], ['Do you do facelift conversions?', 'Yes, for many popular models.']],
  },
  'ceramic-coating-nairobi': {
    lead: `Ceramic coating in Nairobi gives your paint a hard, glossy, water-repelling layer that makes washing easier and protects against sun, dust and bird droppings. We correct the paint first, then apply the coating in a clean bay.`,
    offer: ['Paint correction before coating', '1 to 5-year ceramic coatings', 'Wheel and glass coating', 'Interior fabric and leather protection', 'Coating maintenance washes'],
    prices: [['Entry 1-year coating, saloon', 'KSh 25,000 – 40,000', '1 day'], ['3-year coating with polish, SUV', 'KSh 45,000 – 75,000', '1–2 days'], ['5-year coating with full correction', 'KSh 70,000 – 120,000', '2–3 days'], ['Wheels and glass add-on', 'KSh 8,000 – 20,000', '2–4 hours']],
    detail: ['Preparation is most of the job', `<p>A coating locks in whatever is under it, including swirls and scratches. That is why we wash, decontaminate and machine polish the paint before coating. A ceramic coating is not scratch-proof, but it resists light marks, keeps colours rich and lets dust and water slide off.</p>`],
    tips: ['Choose paint correction first for the best gloss', 'Avoid washing for one week after coating', 'Hand wash with pH-neutral shampoo', 'Book a yearly inspection and top-up'],
    faq: [['How much is ceramic coating in Nairobi?', 'About KSh 25,000 to 120,000 depending on the coating life and paint correction needed.'], ['How long does ceramic coating last?', 'From one to five years depending on the product and care.'], ['Is ceramic coating scratch-proof?', 'No. It resists light marks but deep scratches still need repair.'], ['Can you coat wheels and glass?', 'Yes.']],
  },
  'car-detailing-nairobi': {
    lead: `Car detailing in Nairobi for drivers who want their car to look and feel new: deep interior cleaning, shampooing, leather care, engine bay cleaning, polishing and protection, done by hand.`,
    offer: ['Full interior detailing and shampoo', 'Leather cleaning and conditioning', 'Exterior polish and wax', 'Engine bay cleaning', 'Headlight restoration', 'Pre-sale detailing'],
    prices: [['Interior detailing', 'KSh 5,000 – 12,000', '3–5 hours'], ['Exterior polish and wax', 'KSh 5,000 – 15,000', '3–5 hours'], ['Full detail (inside and out)', 'KSh 10,000 – 30,000', '1 day'], ['Engine bay cleaning', 'KSh 2,000 – 5,000', '1 hour']],
    detail: ['More than a car wash', `<p>Detailing removes the dirt a car wash leaves behind: stains in seats, dust in vents, grime in door shuts and oxidation on paint. We use the right products for each surface, so leather does not crack and plastics do not fade. Pre-sale detailing often raises the price a buyer will pay.</p>`],
    tips: ['Detail before selling your car', 'Condition leather every few months', 'Book interior detailing after the rainy season', 'Protect paint with wax or coating afterwards'],
    faq: [['How much is car detailing in Nairobi?', 'From about KSh 5,000 for interior detailing to KSh 30,000 for a full detail.'], ['How long does detailing take?', 'Three hours to a full day.'], ['Do you clean engines?', 'Yes, safely, protecting electrical parts.'], ['Can detailing remove seat stains?', 'Most stains, yes, with shampoo and extraction.']],
  },
  'truck-body-conversion-companies-kenya': {
    lead: `Need to change what your vehicle does? We are one of the truck and vehicle body conversion companies in Kenya, converting dropsides to box bodies, flatbeds to tippers, vans to mobile shops, pickups to service bodies, and trucks to mobile clinics, food trucks and campers.`,
    offer: ['Dropside to box body or tipper', 'Flatbed to recovery or car carrier', 'Food trucks and mobile shops', 'Mobile clinics, offices and classrooms', 'Overland campers', 'Crane, tail lift and wet-kit fitting'],
    prices: [['Dropside to box body', 'KSh 250,000 – 500,000', '1–2 weeks'], ['Flatbed to tipper (with hydraulics)', 'KSh 450,000 – 900,000', '2–3 weeks'], ['Food truck or mobile shop', 'KSh 400,000 – 1,500,000', '3–6 weeks'], ['Mobile clinic conversion', 'KSh 1,000,000 – 3,500,000', '4–8 weeks']],
    detail: ['Paperwork for a body conversion', `<p>Changing the body type means the logbook must be updated through NTSA. We build to the requirements and give you the documents for inspection. We also check the chassis payload, because a conversion that adds weight can push the vehicle over its legal limit.</p>`],
    tips: ['Check that the chassis can carry the new body', 'Plan electrics, water and gas for mobile businesses early', 'Update your logbook body type with NTSA', 'Tell your insurer about the conversion'],
    faq: [['Can I change my truck body type in Kenya?', 'Yes. After conversion, the vehicle is inspected and the logbook body type updated through NTSA.'], ['How much does a body conversion cost?', 'From about KSh 250,000 for a simple conversion to over KSh 3 million for a mobile clinic.'], ['Do you build food trucks?', 'Yes, with kitchens, serving hatches, gas and electrics.'], ['Can you fit a crane to my truck?', 'Yes, with a proper subframe.']],
  },
  'hydraulic-tail-lift-installation-nairobi': {
    lead: `A hydraulic tail lift makes loading heavy goods quick and safe. We supply and fit tail lifts in Nairobi on box bodies, insulated bodies and curtain-siders for beverage, furniture, gas and distribution companies.`,
    offer: ['Column and cantilever tail lifts', 'Tuck-under tail lifts', 'Platform sizing for pallets and trolleys', 'Electrical and hydraulic installation', 'Tail lift repairs and servicing'],
    prices: [['Column tail lift, light truck, fitted', 'KSh 350,000 – 600,000', '3–5 days'], ['Cantilever tail lift, medium truck, fitted', 'KSh 500,000 – 900,000', '4–6 days'], ['Tail lift service', 'KSh 8,000 – 25,000', 'half day'], ['Hydraulic repair', 'KSh 15,000 – 80,000', '1–2 days']],
    detail: ['Choosing the right tail lift', `<p>Lift capacity should exceed your heaviest single item plus the person moving it. We also check the body floor height, the rear overhang and the battery and alternator, because a tail lift draws heavy current. A tail lift fitted without strengthening the rear frame can crack the body.</p>`],
    tips: ['Choose capacity for your heaviest load plus a margin', 'Ask about battery and charging upgrades', 'Service hydraulics every six months', 'Train drivers on safe use'],
    faq: [['How much is a tail lift in Kenya?', 'Fitted, about KSh 350,000 to 900,000 depending on type and capacity.'], ['Can you fit a tail lift to my existing body?', 'Yes, after checking and strengthening the rear frame if needed.'], ['Do you repair tail lifts?', 'Yes, including hydraulics and electrics.'], ['How long does installation take?', 'Three to six days.']],
  },
  'alloy-wheel-refurbishment-nairobi': {
    lead: `Kerbed, scratched or corroded rims? Our alloy wheel refurbishment in Nairobi repairs damage and refinishes wheels in silver, black, gunmetal, diamond-cut or a custom colour.`,
    offer: ['Kerb damage repair', 'Full powder coat or paint refinish', 'Colour changes', 'Diamond-cut finish (where possible)', 'Bent rim straightening', 'Tyre fitting and balancing'],
    prices: [['Kerb repair per wheel', 'KSh 3,000 – 6,000', 'same day'], ['Full refinish per wheel', 'KSh 4,000 – 10,000', '1–2 days'], ['Rim straightening per wheel', 'KSh 2,500 – 8,000', 'same day'], ['Set of four, colour change', 'KSh 16,000 – 40,000', '1–3 days']],
    detail: ['Safety first', `<p>Before refinishing, we check each rim for cracks and bends. Bent rims are straightened and balanced; cracked rims are a safety risk and we advise replacement. Refinishing then strips old paint and corrosion and applies a durable coat that resists brake dust.</p>`],
    tips: ['Check for cracks before cosmetic work', 'Balance wheels after straightening', 'Clean wheels with non-acid cleaners', 'Consider a coating to repel brake dust'],
    faq: [['How much does rim refurbishment cost in Nairobi?', 'About KSh 4,000 to 10,000 per wheel for a full refinish.'], ['Can bent rims be fixed?', 'Most bends can be straightened; cracked rims should be replaced.'], ['Can you change rim colour?', 'Yes.'], ['How long does it take?', 'Same day to three days.']],
  },
  'headlight-restoration-nairobi': {
    lead: `Yellow, foggy headlights reduce night visibility and make a car look old. Our headlight restoration in Nairobi sands, polishes and UV-seals the lenses so they stay clear.`,
    offer: ['Headlight sanding and polishing', 'UV-protective clear coat', 'Fog light restoration', 'Headlight bulb and alignment check', 'Headlight replacement if needed'],
    prices: [['Restoration, pair', 'KSh 3,000 – 8,000', '1–2 hours'], ['With UV clear coat, pair', 'KSh 5,000 – 10,000', '2–3 hours'], ['Headlight beam alignment', 'KSh 1,000 – 3,000', '30 minutes']],
    detail: ['Why a UV seal matters', `<p>Polishing alone makes lenses clear for a few months, then the sun yellows them again. We finish with a UV-resistant clear coat that keeps the lens clear far longer. If moisture is inside the lamp, the seal has failed and we advise on resealing or replacement.</p>`],
    tips: ['Choose a UV seal for long-lasting results', 'Check beam alignment after restoration', 'Moisture inside means a failed seal', 'Clean headlights gently, without abrasive cloths'],
    faq: [['How much is headlight restoration in Nairobi?', 'About KSh 3,000 to 10,000 for a pair.'], ['How long does it last?', 'With a UV seal, usually a year or more.'], ['Can you fix moisture inside headlights?', 'Sometimes by resealing; otherwise replacement is better.'], ['How long does it take?', 'One to three hours.']],
  },

  // ---------------- Car repair & servicing
  'engine-overhaul-nairobi': {
    lead: `Engine knocking, burning oil, losing compression or overheating? Our engine overhaul service in Nairobi rebuilds petrol and diesel engines with new rings, bearings, gaskets and seals, machining the block and head where needed.`,
    offer: ['Top overhaul (cylinder head)', 'Full engine overhaul', 'Head skimming and valve work', 'Crankshaft grinding and line boring', 'Engine replacement with tested units', 'Petrol, diesel and hybrid engines'],
    prices: [['Head gasket and top overhaul, 4-cylinder', 'KSh 35,000 – 90,000', '3–5 days'], ['Full overhaul, 4-cylinder petrol', 'KSh 80,000 – 180,000', '5–10 days'], ['Full overhaul, diesel / V6 / V8', 'KSh 150,000 – 350,000', '7–14 days'], ['Engine replacement (used unit, fitted)', 'KSh 120,000 – 600,000+', '3–7 days']],
    detail: ['Overhaul or replace?', `<p>We start with a compression and leak-down test to see what is worn. A top overhaul fixes valve and head gasket problems; a full overhaul is needed when rings, pistons or bearings are worn. Sometimes a good imported used engine costs less than rebuilding, and we price both so you can choose.</p>`],
    tips: ['Ask for a compression test before agreeing to an overhaul', 'Insist on new gaskets, seals and bearings', 'Run in the engine gently for the first 1,000 km', 'Change oil early after an overhaul'],
    faq: [['How much is an engine overhaul in Kenya?', 'From about KSh 80,000 for a 4-cylinder petrol engine to KSh 350,000 for a diesel or V8.'], ['How long does an engine overhaul take?', 'Five to fourteen days depending on machining and parts.'], ['What are signs I need an overhaul?', 'Knocking, blue smoke, high oil use, low compression and loss of power.'], ['Do you offer engine replacement?', 'Yes, with tested imported units.']],
  },
  'automatic-gearbox-repair-nairobi': {
    lead: `Jerking, slipping, delayed engagement or a gearbox warning light? Our automatic gearbox repair in Nairobi diagnoses and fixes conventional automatics, CVTs and DSG gearboxes for Toyota, Nissan, Honda, Subaru, Mercedes-Benz, BMW, Audi and Range Rover.`,
    offer: ['Computer diagnosis of gearbox faults', 'Gearbox fluid service and flush', 'Valve body and solenoid repair', 'Torque converter repair', 'Full gearbox rebuild', 'CVT and DSG repairs'],
    prices: [['Gearbox diagnosis', 'KSh 2,500 – 5,000', '1–2 hours'], ['ATF service', 'KSh 8,000 – 25,000', 'half day'], ['Solenoid / valve body repair', 'KSh 25,000 – 80,000', '2–4 days'], ['Full gearbox rebuild', 'KSh 80,000 – 250,000', '5–10 days']],
    detail: ['Not every gearbox problem needs a rebuild', `<p>Many shifting problems come from old fluid, a faulty solenoid, a sensor or software, not worn internals. We scan the gearbox computer, check fluid level and condition and road test before recommending work. That often saves the cost of a full rebuild.</p>`],
    tips: ['Change gearbox fluid at the interval in your manual', 'Never ignore gearbox warning lights', 'Use the correct fluid for your gearbox', 'Avoid harsh launches with a slipping gearbox'],
    faq: [['How much is automatic gearbox repair in Nairobi?', 'From about KSh 8,000 for a fluid service to KSh 250,000 for a full rebuild.'], ['Can you repair CVT gearboxes?', 'Yes, including Toyota, Nissan and Honda CVTs.'], ['What causes gearbox jerking?', 'Old fluid, faulty solenoids, sensors, software or worn clutches inside.'], ['How long does a rebuild take?', 'Five to ten days.']],
  },
  'suspension-repair-nairobi': {
    lead: `Knocking over bumps, pulling, bouncing or uneven tyre wear? Our suspension repair in Nairobi replaces shock absorbers, bushes, ball joints, links and control arms, and repairs air suspension on Range Rover, Mercedes-Benz, BMW and Audi.`,
    offer: ['Shock absorber replacement', 'Control arm bushes and ball joints', 'Stabiliser links and bushes', 'Coil spring replacement', 'Air suspension repair', 'Wheel alignment'],
    prices: [['Suspension check', 'KSh 1,000 – 3,000', '30–60 minutes'], ['Shock absorbers, pair fitted', 'KSh 15,000 – 60,000', 'half day'], ['Bushes and links', 'KSh 6,000 – 30,000', 'half day'], ['Air suspension repair', 'KSh 30,000 – 180,000', '1–3 days']],
    detail: ['Kenyan roads are hard on suspension', `<p>Potholes and bumps wear bushes and shocks quickly. Worn suspension does more than make noise: it lengthens braking distance and wears tyres. We inspect every joint on a lift, replace only what is worn and finish with wheel alignment.</p>`],
    tips: ['Replace shocks in pairs on the same axle', 'Do a wheel alignment after suspension work', 'Listen for knocks over bumps', 'Check tyre wear patterns monthly'],
    faq: [['How much is suspension repair in Nairobi?', 'From about KSh 6,000 for bushes to KSh 60,000 for a pair of shocks, and more for air suspension.'], ['Do you repair air suspension?', 'Yes, on Range Rover, Land Rover, Mercedes-Benz, BMW, Audi and Lexus.'], ['What causes knocking over bumps?', 'Usually worn links, bushes, ball joints or shocks.'], ['Should I do alignment after?', 'Yes.']],
  },
  'brake-system-repair-nairobi': {
    lead: `Squealing, grinding, a soft pedal or an ABS light? Our brake system repair in Nairobi covers pads, discs, drums, callipers, brake lines, fluid and ABS faults, with quality parts and a road test before handover.`,
    offer: ['Brake pad and shoe replacement', 'Disc skimming and replacement', 'Calliper repair', 'Brake fluid flush', 'Brake line replacement', 'ABS diagnosis and repair'],
    prices: [['Brake pads, one axle fitted', 'KSh 4,000 – 15,000', '1–2 hours'], ['Disc skimming, pair', 'KSh 2,500 – 6,000', '1–2 hours'], ['Brake fluid flush', 'KSh 3,000 – 6,000', '1 hour'], ['ABS fault diagnosis and repair', 'KSh 5,000 – 40,000', '1–2 days']],
    detail: ['Signs your brakes need attention', `<p>Squealing usually means worn pads; grinding means metal on metal and can ruin discs. A soft pedal can mean air or old fluid in the system. Brake fluid absorbs water over time, so we test and replace it every two years. We only fit quality pads that suit Kenyan heat and hills.</p>`],
    tips: ['Never ignore grinding noises', 'Replace brake fluid every two years', 'Have brakes checked before long trips', 'Choose quality pads, not the cheapest'],
    faq: [['How much does brake repair cost in Nairobi?', 'Pads cost about KSh 4,000 to 15,000 per axle fitted; ABS repairs vary.'], ['Why are my brakes squealing?', 'Usually worn pads, glazed discs or missing anti-squeal shims.'], ['How often should I change brake fluid?', 'Every two years.'], ['Do you fix ABS lights?', 'Yes, we diagnose sensors, wiring and modules.']],
  },
  'car-ac-repair-nairobi': {
    lead: `Car AC blowing warm air, smelling bad or making noise? Our car AC repair in Nairobi finds leaks, recharges gas, replaces compressors and cleans the system, so your car stays cool in traffic.`,
    offer: ['AC gas recharge (regas)', 'Leak detection and repair', 'Compressor replacement', 'Condenser and radiator fan repair', 'Cabin filter and evaporator cleaning', 'Climate control electrical faults'],
    prices: [['AC check and regas', 'KSh 3,500 – 8,000', '1–2 hours'], ['Leak repair', 'KSh 5,000 – 25,000', '1 day'], ['Compressor replacement', 'KSh 25,000 – 90,000', '1–2 days'], ['Evaporator clean and cabin filter', 'KSh 3,000 – 8,000', '1–2 hours']],
    detail: ['Why AC gas runs out', `<p>A car AC is a sealed system, so if it needs regassing often there is a leak. We add UV dye and find the leak before recharging, which saves you paying for gas again and again. Bad smells usually come from a dirty evaporator and cabin filter, which we clean.</p>`],
    tips: ['Find the leak instead of regassing repeatedly', 'Replace the cabin filter yearly', 'Run the AC weekly to keep seals healthy', 'Check the condenser fan if AC is weak in traffic'],
    faq: [['How much is car AC repair in Nairobi?', 'From about KSh 3,500 for a regas to KSh 90,000 for a compressor.'], ['Why does my AC blow warm air?', 'Low gas from a leak, a failed compressor, fan or an electrical fault.'], ['How often should I regas my AC?', 'A healthy system should not need regular regassing; frequent regas means a leak.'], ['Can you fix bad AC smells?', 'Yes, by cleaning the evaporator and replacing the cabin filter.']],
  },
  'car-diagnostics-nairobi': {
    lead: `Check engine light on? Our computerised car diagnostics in Nairobi read every control module, from engine and gearbox to ABS, airbags and body electronics, so we fix the real cause instead of guessing.`,
    offer: ['Full system scan of all modules', 'Check engine light diagnosis', 'Live data testing', 'Electrical fault tracing', 'Pre-purchase diagnostic scans', 'Fault code clearing after repair'],
    prices: [['Basic engine scan', 'KSh 1,500 – 3,000', '30 minutes'], ['Full system diagnostic', 'KSh 2,500 – 5,000', '1 hour'], ['Electrical fault tracing', 'KSh 3,000 – 15,000', '2 hours – 1 day'], ['Pre-purchase scan', 'KSh 3,000 – 6,000', '1 hour']],
    detail: ['A fault code is only the start', `<p>A code tells us which system reported a problem, not always what part failed. We use dealer-level scan tools, look at live sensor data and test wiring before recommending a part. That way you do not pay for parts that were never faulty.</p>`],
    tips: ['Do not just clear codes without fixing the cause', 'A flashing check engine light means stop driving', 'Get a full scan before buying a used car', 'Ask for a printed fault report'],
    faq: [['How much is car diagnostics in Nairobi?', 'About KSh 1,500 to 5,000 depending on the scan depth.'], ['Can you diagnose European cars?', 'Yes, including Mercedes-Benz, BMW, Audi, VW, Range Rover and Porsche.'], ['What does a flashing check engine light mean?', 'Usually a serious misfire; stop driving and get it checked.'], ['Do you give a report?', 'Yes, we explain the codes and the fix.']],
  },
  'full-car-service-nairobi': {
    lead: `A full car service in Nairobi keeps your car reliable and protects its value. We change the oil and filters, check over 40 items, top up fluids and give you a written report with photos, with genuine-grade parts.`,
    offer: ['Engine oil and oil filter', 'Air, fuel and cabin filters', 'Spark plugs where due', 'Brake, suspension and steering inspection', 'Fluid top-ups and battery test', 'Diagnostic scan'],
    prices: [['Minor service, small car', 'KSh 5,000 – 10,000', '2 hours'], ['Full service, small car', 'KSh 8,000 – 20,000', 'half day'], ['Full service, SUV / diesel', 'KSh 15,000 – 40,000', 'half day'], ['Full service, European luxury', 'KSh 25,000 – 70,000', '1 day']],
    detail: ['Minor, major or full service?', `<p>A minor service is an oil and filter change with basic checks. A full or major service adds all filters, plugs where due, a detailed inspection and fluid checks. We follow your car's service schedule and mileage and tell you what is due now and what can wait.</p>`],
    tips: ['Follow the mileage interval for your car', 'Ask for the oil grade and brand used', 'Keep a service record for resale', 'Do not skip the air filter on dusty roads'],
    faq: [['How much is a full car service in Nairobi?', 'About KSh 8,000 to 20,000 for a small car and more for SUVs and luxury cars.'], ['How often should I service my car?', 'Usually every 5,000–10,000 km or six months, depending on the car and oil.'], ['What is included in a full service?', 'Oil, filters, plugs where due, a multi-point inspection and a diagnostic scan.'], ['Do you use genuine parts?', 'Genuine or OEM-grade parts, and you can see the old parts.']],
  },
  'exhaust-repair-nairobi': {
    lead: `Loud exhaust, rattles or fumes in the cabin? Our exhaust repair in Nairobi welds and replaces silencers, pipes, flexi joints, mounts and catalytic converters on cars, SUVs and trucks.`,
    offer: ['Silencer and muffler replacement', 'Pipe and flexi joint repair', 'Exhaust welding', 'Hangers and mounts', 'Catalytic converter cleaning or replacement', 'Custom and performance exhausts'],
    prices: [['Exhaust weld repair', 'KSh 2,000 – 6,000', '1 hour'], ['Flexi joint replacement', 'KSh 4,000 – 10,000', '1–2 hours'], ['Silencer replacement', 'KSh 6,000 – 25,000', '2–3 hours'], ['Custom exhaust system', 'KSh 25,000 – 120,000', '1–2 days']],
    detail: ['Fumes are a safety issue', `<p>An exhaust leak near the front can let carbon monoxide into the cabin. We find leaks on a lift, repair or replace the damaged parts and check the mounts, because broken hangers cause most rattles. Custom exhausts are built to sound good while staying within noise rules.</p>`],
    tips: ['Fix exhaust leaks quickly for safety', 'Check hangers if the exhaust rattles', 'Keep noise within legal limits', 'A failing catalytic converter can cut power'],
    faq: [['How much is exhaust repair in Nairobi?', 'From about KSh 2,000 for welding to KSh 25,000 for a silencer.'], ['Can you build custom exhausts?', 'Yes, within legal noise limits.'], ['Why is my exhaust loud?', 'Usually a hole, a failed flexi joint or a damaged silencer.'], ['Do you repair truck exhausts?', 'Yes.']],
  },

  // ---------------- Body builders by town
  'truck-body-builders-in-nairobi': {
    lead: `Looking for truck body builders in Nairobi? Elisa Motors builds tipper, box, dropside, flatbed, insulated, tanker and special bodies for trucks across Nairobi, from Industrial Area, Mombasa Road and Baba Dogo to Embakasi, Ruiru and Kitengela.`,
    offer: ['Tipper, dropside and flatbed bodies', 'Box, curtain-sider and container bodies', 'Insulated and refrigerated bodies', 'Water bowsers and exhauster tanks', 'Body repairs, refurbishment and accident repair', 'Branding and painting'],
    prices: [['Dropside body, light truck', 'KSh 160,000 – 320,000', '1–2 weeks'], ['Box body, Isuzu NPR', 'KSh 300,000 – 480,000', '1–2 weeks'], ['Tipper body, 10-wheeler', 'KSh 650,000 – 1,200,000', '2–3 weeks'], ['Body repair and repaint', 'KSh 40,000 – 250,000', '3–10 days']],
    detail: ['Serving Nairobi fleets and owners', `<p>Nairobi is Kenya's biggest market for trucks, from distributors in Industrial Area to construction firms along the bypasses. We are easy to reach from Mombasa Road, Enterprise Road, Lusaka Road, Thika Road and the Eastern and Southern bypasses. Fleet owners can book several trucks at once and we schedule them to keep work moving.</p>`],
    tips: ['Visit with the truck so we can measure the chassis', 'Ask for a drawing before fabrication starts', 'Plan branding with the body build', 'Book fleets in batches to reduce downtime'],
    faq: [['Where are truck body builders in Nairobi?', 'Many are around Industrial Area, Mombasa Road and the bypasses. Contact us for directions to our workshop.'], ['How much is a truck body in Nairobi?', 'From about KSh 160,000 for a light dropside to KSh 1.2 million for a heavy tipper.'], ['Do you repair truck bodies?', 'Yes, including accident damage.'], ['Can I book on WhatsApp?', 'Yes. Send your truck model and the body you need.']],
  },
  'truck-body-builders-in-mombasa': {
    lead: `Truck owners in Mombasa and the Coast can get bodies built by Elisa Motors. We build tipper, flatbed, container, box and tanker bodies for port, cargo and construction work, and we arrange the trip to and from our workshop.`,
    offer: ['Container and twist-lock flatbeds', 'Skeletal and flatbed trailers', 'Tipper bodies for quarry and construction', 'Water and fuel tanks', 'Rust-resistant galvanised bodies', 'Body repairs and repainting'],
    prices: [['Flatbed with twist locks', 'KSh 300,000 – 600,000', '1–2 weeks'], ['Tipper body, 10-wheeler', 'KSh 650,000 – 1,200,000', '2–3 weeks'], ['Skeletal semi-trailer', 'KSh 1,500,000 – 2,500,000', '3–5 weeks'], ['Galvanising / anti-rust upgrade', 'add 10–25%', '—']],
    detail: ['Built for salty Coast air', `<p>Sea air rusts steel quickly, so for Mombasa trucks we recommend galvanised parts, thorough priming and sealed seams. Port work also needs container-ready flatbeds and trailers that meet weighbridge axle limits on the Mombasa–Nairobi highway.</p>`],
    tips: ['Choose galvanised or well-sealed steel near the sea', 'Wash salt off the body regularly', 'Plan axle loads for weighbridges on the A109', 'Ask us about transport to and from the workshop'],
    faq: [['Do you serve Mombasa?', 'Yes. Customers from Mombasa and the Coast send trucks to us, and we can help plan the trip.'], ['What bodies are popular in Mombasa?', 'Container flatbeds, trailers, tippers and tankers.'], ['How do you stop rust at the Coast?', 'Galvanised parts, proper priming, sealed seams and quality paint.'], ['How long does a build take?', 'One to five weeks depending on the body.']],
  },
  'truck-body-builders-in-nakuru': {
    lead: `Truck body builders for Nakuru and the Rift Valley: Elisa Motors builds bodies for farming, dairy, flowers, livestock and construction trucks in Nakuru, Naivasha, Njoro and Molo, and we help arrange delivery to our workshop.`,
    offer: ['Dropside and high-side farm bodies', 'Insulated bodies for dairy and flowers', 'Cattle and livestock bodies', 'Tipper bodies', 'Water bowsers for farms and estates', 'Repairs and refurbishment'],
    prices: [['Dropside farm body, FRR', 'KSh 280,000 – 500,000', '1–2 weeks'], ['Insulated dairy body, NPR', 'KSh 600,000 – 1,100,000', '2–3 weeks'], ['Cattle body, FRR', 'KSh 300,000 – 450,000', '1–2 weeks'], ['Water bowser, 10,000 L', 'KSh 700,000 – 1,300,000', '2–3 weeks']],
    detail: ['Bodies for Rift Valley agriculture', `<p>Nakuru trucks carry milk, potatoes, maize, flowers and livestock, often on rough farm roads. We build bodies with strong floors, good drainage and reinforced hinges, and insulated bodies that keep milk and flowers cool on the run to Nairobi.</p>`],
    tips: ['Choose insulation thickness for milk or flowers', 'Reinforce floors for heavy produce sacks', 'Add partitions on livestock bodies', 'Ask us to plan delivery from Nakuru'],
    faq: [['Do you serve Nakuru?', 'Yes. Customers from Nakuru, Naivasha and the Rift Valley send trucks to us.'], ['What bodies do Nakuru farmers need?', 'Dropsides, insulated dairy bodies, cattle bodies and water bowsers.'], ['How much is a cattle body?', 'About KSh 300,000 to 450,000 for an FRR.'], ['Can you build insulated milk bodies?', 'Yes, with food-grade interiors.']],
  },
  'truck-body-builders-in-eldoret': {
    lead: `Truck body builders serving Eldoret and the North Rift: we build bodies for grain, timber, milk, livestock and transit trucks, including long-haul trucks on the Northern Corridor to Uganda.`,
    offer: ['High-side bodies for grain and maize', 'Timber and log carriers', 'Insulated milk bodies', 'Flatbeds and trailers for transit', 'Tipper bodies', 'Repairs and repainting'],
    prices: [['High-side grain body, FSR', 'KSh 350,000 – 600,000', '1–2 weeks'], ['Timber carrier body', 'KSh 250,000 – 550,000', '1–2 weeks'], ['Insulated milk body, NPR', 'KSh 600,000 – 1,100,000', '2–3 weeks'], ['Flatbed semi-trailer', 'KSh 1,800,000 – 3,200,000', '3–5 weeks']],
    detail: ['For the Northern Corridor', `<p>Eldoret is a hub for grain, milk and timber and for transit trucks heading to Malaba and Busia. We build bodies with tarpaulin frames for grain, strong stakes for timber and axle layouts that pass weighbridges along the corridor.</p>`],
    tips: ['Fit a tarpaulin frame for grain', 'Plan axle loads for Northern Corridor weighbridges', 'Choose strong stakes for timber', 'Ask us about delivery from Eldoret'],
    faq: [['Do you serve Eldoret?', 'Yes. We work with customers across the North Rift.'], ['What bodies are common in Eldoret?', 'High-side grain bodies, timber carriers, milk bodies and trailers.'], ['Can you build trailers for transit?', 'Yes, flatbed and skeletal semi-trailers.'], ['How long does it take?', 'One to five weeks.']],
  },
  'truck-body-builders-in-kisumu': {
    lead: `Truck body builders for Kisumu and Western Kenya: Elisa Motors builds bodies for fish, sugar cane, produce, construction and distribution trucks in Kisumu, Kakamega, Bungoma, Busia and Homa Bay.`,
    offer: ['Insulated fish bodies', 'Sugar cane carriers', 'Box bodies for distribution', 'Tipper bodies for construction', 'Water bowsers', 'Repairs and refurbishment'],
    prices: [['Insulated fish body, NPR', 'KSh 600,000 – 1,100,000', '2–3 weeks'], ['Sugar cane body, FSR', 'KSh 300,000 – 550,000', '1–2 weeks'], ['Box body, NPR', 'KSh 300,000 – 480,000', '1–2 weeks'], ['Tipper body, 10-wheeler', 'KSh 650,000 – 1,200,000', '2–3 weeks']],
    detail: ['Bodies for the lake region', `<p>Fish needs insulated, washable bodies with drains that resist salt and ice. Sugar cane trucks need tall, strong stakes and side gates. We build both, along with box and tipper bodies for distributors and contractors across Western Kenya.</p>`],
    tips: ['Choose GRP-lined insulated bodies for fish', 'Use strong stakes for cane loads', 'Wash insulated bodies after every trip', 'Ask us to arrange delivery from Kisumu'],
    faq: [['Do you serve Kisumu?', 'Yes, and Western Kenya towns including Kakamega, Bungoma and Busia.'], ['Can you build fish trucks?', 'Yes, insulated bodies with drains and food-grade interiors.'], ['Do you build sugar cane carriers?', 'Yes.'], ['How long does it take?', 'One to three weeks for most bodies.']],
  },
  'truck-body-builders-in-thika': {
    lead: `Truck body builders for Thika, Juja, Ruiru and Murang'a: we build tipper, dropside, box and insulated bodies for quarry, pineapple, coffee, manufacturing and distribution trucks, just a short drive down Thika Road from our workshop.`,
    offer: ['Quarry and ballast tipper bodies', 'Dropside and high-side bodies', 'Box bodies for factories and distributors', 'Insulated bodies', 'Water bowsers', 'Repairs and repainting'],
    prices: [['Tipper body, FRR / FSR', 'KSh 450,000 – 750,000', '2 weeks'], ['Dropside body, NPR', 'KSh 180,000 – 320,000', '1–2 weeks'], ['Box body, FRR', 'KSh 400,000 – 700,000', '1–2 weeks'], ['Body repair and repaint', 'KSh 40,000 – 200,000', '3–10 days']],
    detail: ['Close to Thika industry', `<p>Thika's quarries, factories and farms keep trucks busy. Quarry tippers need thick floors and strong hydraulics; factory distribution trucks need lockable box bodies. Thika Road makes it easy to bring your truck in and pick it up the same day for smaller jobs.</p>`],
    tips: ['Use thicker floors for quarry work', 'Book repairs early in the week for faster turnaround', 'Ask for a drawing before fabrication', 'Combine repairs and repainting in one visit'],
    faq: [['Do you serve Thika?', 'Yes, plus Juja, Ruiru, Kenol and Murang\'a.'], ['What bodies are common in Thika?', 'Quarry tippers, dropsides and box bodies.'], ['How much is a tipper body?', 'About KSh 450,000 to 750,000 for an FRR or FSR.'], ['Can you repair my tipper?', 'Yes, floors, hydraulics and hinges.']],
  },
};

Object.assign(RICH, RICH_GARAGE, RICH_HEAVY, RICH_TRUCK, RICH_PAINT);

// ------------------------------------------------------------------ renderer
export const groupOf = (slug) => SERVICE_GROUPS.find((g) => g.pages.some(([s]) => s === slug));

export function richHtml(slug, { K, telA, waA, site, year, related, searches, townLinks }) {
  const r = RICH[slug];
  const g = groupOf(slug);
  const steps = STEPS[g.id];
  const why = WHY[g.id];
  return `
<p>${r.lead}</p>
<p><b>Call ${telA()} or WhatsApp ${waA(`Hi ${site.name}, I would like a quote for ${K}.`, site.phone)}</b> for a free quote. Send photos, your vehicle model and what you need, and we reply the same day.</p>
<h2>${K}: what we do</h2>
<ul>${r.offer.map((o) => `<li>${o}</li>`).join('')}</ul>
<h2>${K}: prices in Kenya</h2>
<p>These are indicative prices for ${year}. Your exact price depends on the vehicle, materials and condition, and we confirm it in writing after inspection.</p>
<table class="spec"><thead><tr><th>Job</th><th>Indicative price</th><th>Time</th></tr></thead><tbody>${r.prices.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table>
<h2>${r.detail[0]}</h2>
${r.detail[1]}
<h2>How we work</h2>
<ol>${steps.map(([t, d]) => `<li><b>${t}.</b> ${d}</li>`).join('')}</ol>
<h2>Tips before you book</h2>
<ul>${r.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
<h2>Why choose Elisa Motors</h2>
<ul>${why.map((w) => `<li>${w}</li>`).join('')}</ul>
<h2>Areas we serve</h2>
<p>Our workshop is in Nairobi, and we serve customers from ${TOWNS}. ${townLinks ? `Body builders by town: ${townLinks}.` : ''} Outside Nairobi? Call us and we will help plan getting your vehicle to us.</p>
<h2>Related services</h2>
<p>${related}</p>
${searches ? `<h2>Popular searches</h2><div class="chips">${searches}</div>` : ''}
<h2>Book ${K}</h2>
<p>Use the order form on this page, call ${telA()} or WhatsApp us. We confirm your slot and send directions to the workshop. No payment is needed to book.</p>
`;
}
