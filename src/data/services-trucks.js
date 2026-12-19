// In-depth truck, lorry, bus and trailer repair pages (rendered by richHtml in services.js).
// Prices are indicative ranges in Kenya; every job is quoted in writing after inspection.

// Searches about repairing (not building or painting) trucks, lorries, buses and trailers
export const TRUCK_REPAIR = /^(?=.*\b(truck|trucks|lorry|lorries|trailer|trailers|prime mover|canter|fuso|hino|scania|actros|howo|sinotruk|shacman|faw|ud|isuzu (frr|fvr|fvz|fsr|ftr|nqr|npr|nkr|nmr|nlr|giga|cxz|cyz|exz|fvm)|bus|buses|matatu|commercial vehicle)\b)(?=.*\b(repair|repairs|mechanic|mechanics|garage|garages|service|servicing|overhaul|gearbox|brake|brakes|clutch|suspension|diagnostics?|injector|electrical|alignment|differential|engine|maintenance|workshop|workshops|inspection|replacement|turbo|radiator|kingpin|propeller shaft|leaf spring)\b)(?!.*(body|bodies|fabricat|build|paint|branding|bowser|tank|conversion|wrap|install|mounting|fitting|for sale|manufactur|\bkit\b|accident|panel|dent|chassis straight|sub frame|crane|tipper|payload|wheelbase|insurance|loan|finance|import|duty|door|fifth wheel|coupling|tail lift))/;

export const TRUCK_STEPS = [
  ['Book or call', 'Tell us the truck model, mileage and the fault. Send a photo or a video of the warning light or noise on WhatsApp.'],
  ['Diagnosis and quote', 'We road test, scan the ECU, check air pressure, oil and fluids, and give you a written quote with parts and labour.'],
  ['Repair', 'Our truck mechanics repair with genuine or quality aftermarket parts, and keep you updated with photos on WhatsApp.'],
  ['Test and handover', 'We road test loaded where possible, clear fault codes and tell you when the next service is due.'],
];
export const TRUCK_WHY = ['Diagnosis before parts are replaced, so you pay for the real fault', 'Engine, gearbox, brakes, suspension and electrics in one workshop', 'Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW, HOWO, UD and Tata trucks', 'Fast parts sourcing to get your truck back on the road', 'Body repairs, fabrication and painting in the same workshop'];

const brandFaq = (name) => [[`Do you repair ${name} trucks?`, `Yes. We service and repair ${name} engines, gearboxes, brakes, suspension and electrics.`], ['Do you use genuine parts?', 'Genuine or quality aftermarket parts. The quote shows which, with prices.'], ['How long will my truck be off the road?', 'Services take a day. Most repairs take one to five days, overhauls one to two weeks.'], ['How do I book?', 'Call or WhatsApp us with the model, mileage and fault.']];

export const RICH_TRUCK = {
  'truck-repair-nairobi': {
    lead: `A truck that is off the road is losing money every day. Elisa Motors does truck repair in Nairobi for transporters, distributors, contractors and owner-drivers: engines, gearboxes, clutches, air brakes, suspension, differentials and electrics on Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW, HOWO, UD and Tata trucks. We diagnose first and quote in writing before any work starts.`,
    offer: ['Engine repairs and overhauls', 'Gearbox, clutch and propeller shaft repairs', 'Air brake and brake chamber repairs', 'Leaf spring and air suspension repairs', 'Differential and axle repairs', 'ECU diagnostics and auto electrical', 'Scheduled truck servicing', 'Body, chassis and accident repairs'],
    prices: [['Truck diagnosis and road test', 'KSh 3,000 – 10,000', '1–3 hours'], ['Truck service, light (Canter, NQR)', 'KSh 12,000 – 30,000', 'half day'], ['Truck service, heavy (FVZ, Actros)', 'KSh 25,000 – 60,000', '1 day'], ['Clutch replacement', 'KSh 35,000 – 150,000', '1–2 days'], ['Engine overhaul', 'KSh 250,000 – 900,000', '1–2 weeks']],
    detail: ['Fix small faults before they stop the truck', `<p>Most big truck repairs start as small warnings: a slipping clutch, an air leak you can hear, a warning light, smoke or a vibration at speed. Driving on hurts more parts and can be dangerous with a load. We find the cause with a road test and ECU scan, fix it, and tell you what to watch for next.</p><p>For fleets we keep a record of every job on each truck, so repeat faults and service dates are easy to plan.</p>`],
    tips: ['Note the mileage and the exact fault when you call', 'Do not drive on with air brake warnings', 'Service on time, especially oil and fuel filters', 'Send a video of noises or smoke on WhatsApp'],
    faq: [['Which trucks do you repair?', 'Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW, HOWO, UD, Tata and other trucks, plus buses and trailers.'], ['Do you repair air brakes?', 'Yes: compressors, valves, chambers, slack adjusters and lines.'], ['Can you overhaul truck engines?', 'Yes, with machining and a road test after the rebuild.'], ['How do I get a quote?', 'Call or WhatsApp with the truck model, mileage, fault and photos.']],
  },
  'truck-mechanic-nairobi': {
    lead: `Looking for a truck mechanic in Nairobi you can trust? Elisa Motors has mechanics who work on trucks every day, from Isuzu NQR and Canter light trucks to FVZ, Actros and Scania prime movers. We explain the fault, show you the worn parts and agree the price before we start.`,
    offer: ['Fault finding and road tests', 'Engine, injector and turbo repairs', 'Gearbox and clutch work', 'Air brakes and suspension', 'Electrical faults and ECU scans', 'Servicing to the maker schedule'],
    prices: [['Mechanic diagnosis', 'KSh 3,000 – 10,000', '1–3 hours'], ['Brake service, axle', 'KSh 10,000 – 35,000', 'half day'], ['Injector set service', 'KSh 25,000 – 90,000', '1–2 days'], ['Turbo repair or exchange', 'KSh 40,000 – 180,000', '1–3 days']],
    detail: ['What a good truck mechanic does first', `<p>A good mechanic does not start by replacing parts. They listen to the driver, road test the truck, scan the ECU and check pressures and fluids. That way you pay for the real fault, not for guesses. We give you the diagnosis in writing and let you decide before work starts.</p>`],
    tips: ['Bring the driver who knows the fault', 'Ask for the diagnosis in writing', 'Ask to see old parts', 'Keep service records with the truck'],
    faq: [['Do your mechanics work on all truck makes?', 'Yes: Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW, HOWO, UD and Tata.'], ['Can I wait while you work?', 'Small jobs, yes. We tell you the time when you book.'], ['Do you give a warranty?', 'We explain the warranty on parts and labour on your quote.'], ['How do I book?', 'Call or WhatsApp us.']],
  },
  'truck-garage-nairobi': {
    lead: `Elisa Motors is a truck garage in Nairobi with space for light, medium and heavy trucks, buses and trailers. Servicing, mechanical repairs, electrics, body repairs, fabrication and painting are done in one workshop, so your truck does not move between garages.`,
    offer: ['Truck servicing and repairs', 'Diagnostics and auto electrical', 'Brakes, suspension and steering', 'Body and chassis repairs', 'Body fabrication and modifications', 'Truck painting and branding'],
    prices: [['Truck service, light', 'KSh 12,000 – 30,000', 'half day'], ['Truck service, heavy', 'KSh 25,000 – 60,000', '1 day'], ['Wheel alignment, truck', 'KSh 4,000 – 12,000', '1–2 hours'], ['Body repair, per panel', 'KSh 10,000 – 60,000', '1–3 days']],
    detail: ['One garage for the whole truck', `<p>When mechanical work, body repairs and painting are done in different places, the truck is off the road longer and nobody is responsible for the whole job. We plan the work together, so for example a clutch job and a body repair can be done in the same visit.</p>`],
    tips: ['Combine jobs into one visit to save downtime', 'Ask for a full inspection while the truck is in', 'Book services for quiet days of the week', 'Keep a list of known faults to share'],
    faq: [['Can your garage take heavy trucks?', 'Yes, light to heavy trucks, buses and trailers.'], ['Do you do bodywork too?', 'Yes, body repairs, fabrication and painting.'], ['Do you serve fleets?', 'Yes, with records for each truck.'], ['Where are you?', 'In Nairobi. Call or WhatsApp for directions.']],
  },
  'truck-service-nairobi': {
    lead: `Truck service in Nairobi to the maker schedule: engine oil and filters, fuel filters and water separators, air filters, gearbox and differential oils, greasing, brake adjustment and a full safety inspection, for Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW and HOWO trucks.`,
    offer: ['Engine oil and filter change', 'Fuel filter and water separator service', 'Air filter service', 'Gearbox and differential oil checks', 'Greasing of all points', 'Brake, suspension and steering inspection'],
    prices: [['Service, Canter or NQR', 'KSh 12,000 – 25,000', 'half day'], ['Service, FRR or FSR', 'KSh 18,000 – 40,000', 'half day'], ['Service, FVZ, Actros or Scania', 'KSh 25,000 – 60,000', '1 day'], ['Gearbox and diff oil change', 'KSh 10,000 – 35,000', '2–3 hours']],
    detail: ['Kenyan roads are severe service', `<p>Dust, heavy loads, hills and stop-start city driving count as severe service for most truck makers. That means shorter oil and filter intervals than the brochure. Dirty fuel is common, so water separators and fuel filters need regular attention to protect injectors.</p>`],
    tips: ['Use severe-service intervals for dusty routes', 'Drain the water separator often', 'Grease every point at each service', 'Check tyre pressures weekly'],
    faq: [['How often should I service my truck?', 'Follow the maker schedule for severe service, usually every 10,000 to 20,000 km depending on the truck and route.'], ['Do you service fleets?', 'Yes, with a schedule for each truck.'], ['Do you use genuine filters?', 'Genuine or quality brands, as you choose.'], ['How long does a service take?', 'Half a day to a day.']],
  },
  'truck-engine-overhaul-kenya': {
    lead: `Truck engine overhaul in Kenya for Isuzu 4HK1, 6HK1 and 6WF1, Fuso 4M50 and 6M70, Hino J08 and E13, Mercedes OM, Scania DC and other diesel engines. We machine, rebuild and test engines so your truck returns with full power and clean running.`,
    offer: ['In-frame and out-of-frame overhauls', 'Cylinder head reconditioning', 'Crankshaft grinding and block machining', 'Injector and pump calibration', 'Turbo rebuilds', 'Cooling system repairs'],
    prices: [['Top overhaul (head)', 'KSh 80,000 – 250,000', '4–7 days'], ['Full overhaul, light truck', 'KSh 250,000 – 500,000', '1–2 weeks'], ['Full overhaul, heavy truck', 'KSh 450,000 – 1,200,000', '2–3 weeks'], ['Injector calibration', 'KSh 25,000 – 90,000', '1–2 days']],
    detail: ['Signs your truck engine needs work', `<p>Blow-by from the breather, high oil use, white or blue smoke, low power on hills, hard starting and oil in the coolant all point to engine wear. A compression test and oil check show how worn it is. Sometimes injectors or a turbo are the real cause, which costs far less than an overhaul.</p>`],
    tips: ['Test compression before deciding', 'Fix overheating at once', 'Run in gently after the overhaul', 'Change oil early after a rebuild'],
    faq: [['How much is a truck engine overhaul?', 'From about KSh 250,000 for a light truck engine, depending on parts.'], ['Can you overhaul in the truck?', 'Often, yes.'], ['Which engines?', 'Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, Cummins and more.'], ['Do you road test?', 'Yes, every overhauled engine.']],
  },
  'truck-gearbox-repair-nairobi': {
    lead: `Truck gearbox repair in Nairobi for manual, splitter, range and automated gearboxes on Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW and HOWO trucks. We repair jumping gears, hard shifting, noise, oil leaks and range and splitter faults, including ZF and Fast gearboxes.`,
    offer: ['Gearbox overhauls', 'Synchro and bearing replacement', 'Range and splitter air system repairs', 'Gear linkage and cable repairs', 'Automated gearbox diagnostics', 'Oil leak repairs'],
    prices: [['Gearbox diagnosis', 'KSh 3,000 – 10,000', '1–2 hours'], ['Gear linkage repair', 'KSh 8,000 – 30,000', 'half day'], ['Gearbox overhaul, light truck', 'KSh 60,000 – 180,000', '3–5 days'], ['Gearbox overhaul, heavy truck', 'KSh 150,000 – 450,000', '4–8 days']],
    detail: ['Hard shifting is not always the gearbox', `<p>Hard shifting can come from a dragging clutch, worn linkage or an air leak in the range or splitter system, not only the gearbox itself. We check the clutch, linkage and air system first, because those repairs cost far less than opening the gearbox.</p>`],
    tips: ['Change gearbox oil on schedule', 'Do not force gears', 'Fix air leaks in the shift system', 'Report noise early'],
    faq: [['Why does my truck jump out of gear?', 'Usually worn synchros, forks or detents, or worn engine and gearbox mounts.'], ['Do you repair ZF gearboxes?', 'Yes, and Fast and maker gearboxes.'], ['How long does an overhaul take?', 'Three to eight days depending on parts.'], ['How do I book?', 'Call or WhatsApp us.']],
  },
  'truck-clutch-repair-nairobi': {
    lead: `Truck clutch repair in Nairobi: clutch plate, pressure plate, release bearing, flywheel and clutch booster replacement for light and heavy trucks. We fix slipping, judder, dragging and heavy pedal faults on Isuzu, Fuso, Hino, Mercedes-Benz, Scania, FAW and HOWO trucks.`,
    offer: ['Clutch kit replacement', 'Flywheel machining or replacement', 'Clutch booster (servo) repairs', 'Master and slave cylinder repairs', 'Release bearing replacement', 'Clutch adjustment'],
    prices: [['Clutch kit, light truck, fitted', 'KSh 35,000 – 80,000', '1 day'], ['Clutch kit, heavy truck, fitted', 'KSh 80,000 – 180,000', '1–2 days'], ['Clutch booster repair', 'KSh 10,000 – 40,000', 'half day'], ['Flywheel machining', 'KSh 6,000 – 18,000', '1 day']],
    detail: ['Make a truck clutch last', `<p>Riding the clutch, starting off in a high gear and overloading wear clutches fast. When we fit a clutch we check the flywheel, the release system and the booster, because a weak booster or a sticking release bearing will wear a new clutch early.</p>`],
    tips: ['Start off in the right gear', 'Do not rest your foot on the pedal', 'Fix air leaks to the booster', 'Replace the release bearing with the clutch'],
    faq: [['How do I know my clutch is slipping?', 'Engine speed rises but the truck does not speed up, especially on hills with a load.'], ['Do you machine flywheels?', 'Yes, or replace them if needed.'], ['How long does it take?', 'One to two days.'], ['Do you repair clutch boosters?', 'Yes.']],
  },
  'truck-brake-repair-nairobi': {
    lead: `Truck brake repair in Nairobi for air and air-over-hydraulic brakes: compressors, air dryers, valves, brake chambers, slack adjusters, drums, linings, discs and ABS. Safe brakes protect your driver, your load and other road users.`,
    offer: ['Brake lining and drum replacement', 'Brake chamber and spring brake repairs', 'Slack adjuster replacement', 'Air compressor and dryer repairs', 'Air leak tracing', 'ABS diagnostics'],
    prices: [['Brake inspection', 'KSh 2,000 – 6,000', '1 hour'], ['Brake linings, per axle', 'KSh 10,000 – 35,000', 'half day'], ['Brake chamber, each, fitted', 'KSh 6,000 – 25,000', '1–2 hours'], ['Air compressor repair', 'KSh 20,000 – 80,000', '1–2 days']],
    detail: ['Air leaks and long build-up times', `<p>If air pressure takes long to build or drops when parked, there is a leak or a worn compressor. Leaks make the compressor work harder and can apply the spring brakes on the road. We trace leaks with the system pressurised and replace the faulty valve, chamber or line.</p>`],
    tips: ['Drain air tanks daily if there is no auto drain', 'Listen for leaks when parked', 'Check slack adjuster stroke regularly', 'Never ignore a low-air warning'],
    faq: [['Why does my truck lose air?', 'Leaking chambers, valves, fittings or lines, or a worn compressor.'], ['Do you repair ABS?', 'Yes, with diagnostics.'], ['How often should brakes be checked?', 'At every service and whenever the brakes feel different.'], ['Can you fix brakes the same day?', 'Most lining and chamber jobs, yes.']],
  },
  'truck-suspension-repair-nairobi': {
    lead: `Truck suspension repair in Nairobi: leaf springs, centre bolts, U-bolts, bushes, hangers, shackles, shock absorbers, air bags and kingpins for trucks, buses and trailers. Good suspension protects the chassis, the tyres and the load.`,
    offer: ['Leaf spring repair and re-setting', 'New leaf springs and helper leaves', 'Bush, pin and shackle replacement', 'Air suspension bag and valve repairs', 'Shock absorber replacement', 'Kingpin and steering repairs'],
    prices: [['Suspension inspection', 'KSh 2,000 – 6,000', '1 hour'], ['Spring bushes and pins, per axle', 'KSh 8,000 – 30,000', 'half day'], ['Leaf spring set, fitted', 'KSh 25,000 – 120,000', '1 day'], ['Air bag, each, fitted', 'KSh 15,000 – 45,000', '2–3 hours']],
    detail: ['Overloading breaks springs', `<p>Broken leaves, sagging springs and cracked hangers are often caused by overloading and rough roads. A broken leaf puts more load on the rest, so one break soon becomes several. We replace or reset springs to suit your load and check the hangers and chassis for cracks.</p>`],
    tips: ['Stay within the rated load', 'Check U-bolts are tight after a spring repair', 'Replace worn bushes before they wear the eyes', 'Check for uneven tyre wear'],
    faq: [['Can you repair leaf springs?', 'Yes, we reset or replace leaves and complete sets.'], ['Do you repair air suspension?', 'Yes, bags, valves and height control.'], ['Do you replace kingpins?', 'Yes.'], ['How long does a spring repair take?', 'Usually one day.']],
  },
  'truck-differential-repair-kenya': {
    lead: `Truck differential repair in Kenya for single and tandem drive axles: crown wheel and pinion, bearings, diff lock, inter-axle differential and hub reduction repairs on Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, FAW and HOWO trucks.`,
    offer: ['Crown wheel and pinion replacement', 'Differential bearing replacement', 'Diff lock repairs', 'Inter-axle differential repairs', 'Hub and wheel bearing service', 'Axle seal replacement'],
    prices: [['Diff inspection', 'KSh 3,000 – 8,000', '1–2 hours'], ['Hub bearing service, per side', 'KSh 6,000 – 20,000', '2–4 hours'], ['Differential overhaul', 'KSh 80,000 – 300,000', '3–7 days'], ['Crown wheel and pinion set, fitted', 'KSh 120,000 – 400,000', '4–7 days']],
    detail: ['Whining, clunks and leaks', `<p>A whine that changes with speed, clunks when taking up drive and oil on the axle housing are signs of differential wear or low oil. Running a diff low on oil destroys the gears quickly. We drain and inspect the oil first, which often shows whether the gears or bearings are failing.</p>`],
    tips: ['Check axle oil levels at every service', 'Use the right oil grade', 'Do not use the diff lock on tarmac', 'Fix leaking seals early'],
    faq: [['Why does my truck whine?', 'Often differential or bearing wear, or low axle oil.'], ['Do you repair tandem axles?', 'Yes, including inter-axle differentials.'], ['How long does a diff overhaul take?', 'Three to seven days.'], ['Do you supply parts?', 'Yes, genuine and quality aftermarket.']],
  },
  'truck-diagnostics-nairobi': {
    lead: `Truck diagnostics in Nairobi with scan tools for Isuzu, Fuso, Hino, Mercedes-Benz, Scania, MAN, Volvo, FAW and HOWO trucks. We read engine, gearbox, ABS and body fault codes, check live data and find the cause of warning lights, low power and limp mode.`,
    offer: ['Engine fault code reading', 'Live data and injector tests', 'ABS and EBS diagnostics', 'Gearbox and retarder diagnostics', 'AdBlue and emissions faults', 'Dashboard warning lights'],
    prices: [['Full truck scan', 'KSh 3,000 – 8,000', '1 hour'], ['Diagnosis with road test', 'KSh 5,000 – 12,000', '1–3 hours'], ['Sensor replacement', 'KSh 5,000 – 35,000', '1–3 hours'], ['AdBlue system repair', 'KSh 15,000 – 120,000', '1–3 days']],
    detail: ['Limp mode is a warning, not the fault', `<p>When a truck cuts power and goes into limp mode, the ECU is protecting the engine because a sensor reports a problem. The fault code points us to the system, and live data and tests find whether the sensor, the wiring or the engine part has failed.</p>`],
    tips: ['Note when the warning light comes on', 'Do not clear codes before diagnosis', 'Check fuel quality if power is low', 'Keep connectors clean and dry'],
    faq: [['Can you scan my truck?', 'Yes, most makes used in Kenya.'], ['Why is my truck in limp mode?', 'Usually a sensor, wiring, fuel or turbo fault reported by the ECU.'], ['Do you fix AdBlue faults?', 'Yes.'], ['How long does a scan take?', 'About an hour.']],
  },
  'truck-electrical-repair-nairobi': {
    lead: `Truck electrical repair in Nairobi: starters, alternators, batteries, wiring, lights, gauges, tachographs, speed governors and ECU faults on 12 V and 24 V trucks and buses. We trace faults with diagrams and meters instead of guessing.`,
    offer: ['Starter and alternator repairs', 'Battery and charging system checks', 'Wiring harness repairs', 'Lights, indicators and gauges', 'Speed governor faults', 'ECU and sensor faults'],
    prices: [['Electrical diagnosis', 'KSh 3,000 – 10,000', '1–3 hours'], ['Starter repair', 'KSh 8,000 – 30,000', '1 day'], ['Alternator repair', 'KSh 8,000 – 30,000', '1 day'], ['Wiring repair', 'KSh 5,000 – 40,000', '1 day']],
    detail: ['Most electrical faults are connections', `<p>Corroded earths, loose terminals and chafed wires cause most truck electrical faults, from flickering lights to random warning lights. We test voltage drops across connections, repair wiring properly with sealed joints and protect it from rubbing.</p>`],
    tips: ['Keep battery terminals tight and clean', 'Do not add accessories without proper fuses', 'Fix chafed wires early', 'Test the alternator if batteries keep failing'],
    faq: [['Do you repair 24 V systems?', 'Yes, 12 V and 24 V.'], ['Why do my truck batteries keep dying?', 'Usually a charging fault or a drain when parked. We test both.'], ['Do you repair speed governors?', 'We diagnose and repair governor wiring faults.'], ['Can you fix it the same day?', 'Many jobs, yes.']],
  },
  'isuzu-truck-repair-nairobi': {
    lead: `Isuzu truck repair in Nairobi for NKR, NPR, NQR, NMR, FRR, FSR, FTR, FVR, FVZ and Giga trucks and buses. We service and repair 4HK1, 6HK1 and 6WF1 engines, common rail injectors, gearboxes, clutches, brakes, suspension and electrics.`,
    offer: ['Isuzu servicing to schedule', 'Common rail injector and fuel faults', 'Engine repairs and overhauls', 'Gearbox and clutch repairs', 'Brakes and suspension', 'Diagnostics and electrics'],
    prices: [['Service, NQR or NPR', 'KSh 12,000 – 25,000', 'half day'], ['Service, FRR or FVZ', 'KSh 18,000 – 45,000', 'half day'], ['Clutch, FRR, fitted', 'KSh 45,000 – 100,000', '1 day'], ['Injector set service, 4HK1', 'KSh 25,000 – 70,000', '1–2 days']],
    detail: ['Common Isuzu truck faults', `<p>We often see injector faults from dirty fuel, clutch wear on city delivery trucks, brake wear on hilly routes and electrical faults from added accessories. Clean fuel and regular fuel filter changes protect the common rail system, which is the costliest part to repair.</p>`],
    tips: ['Change fuel filters on time', 'Drain the water separator often', 'Use the right engine oil grade', 'Do not overload light trucks'],
    faq: brandFaq('Isuzu'),
  },
  'canter-repair-mechanic-nairobi': {
    lead: `Canter repair in Nairobi for Mitsubishi Fuso Canter trucks: 4D33, 4M50 and 4P10 engines, clutches, gearboxes, brakes, suspension, electrics and injectors. Canters work hard in delivery and transport, so we focus on getting them back on the road quickly.`,
    offer: ['Canter servicing', 'Clutch and gearbox repairs', 'Engine and injector repairs', 'Brakes and suspension', 'Electrical faults', 'Body and tipper repairs'],
    prices: [['Canter service', 'KSh 10,000 – 22,000', 'half day'], ['Clutch, fitted', 'KSh 30,000 – 70,000', '1 day'], ['Brake service', 'KSh 8,000 – 25,000', 'half day'], ['Engine overhaul', 'KSh 180,000 – 380,000', '1–2 weeks']],
    detail: ['Keep your Canter earning', `<p>Canters carry heavy loads on short routes with many stops, which wears clutches, brakes and springs. A service every 5,000 to 10,000 km with a check of brakes, springs and the clutch keeps small faults from stopping the truck.</p>`],
    tips: ['Check springs if the truck sags', 'Do not ride the clutch in traffic', 'Change oil and filters on time', 'Check brakes after hill routes'],
    faq: brandFaq('Mitsubishi Fuso Canter'),
  },
  'howo-truck-repair-kenya': {
    lead: `HOWO truck repair in Kenya for Sinotruk HOWO tippers, prime movers and cargo trucks. We repair WD615 and MC engines, HW gearboxes, clutches, air brakes, axles, suspension and electrics, and source parts fast.`,
    offer: ['HOWO servicing', 'Engine and injector repairs', 'HW gearbox and clutch repairs', 'Air brakes and axles', 'Suspension repairs', 'Electrical and ECU faults'],
    prices: [['HOWO service', 'KSh 25,000 – 55,000', '1 day'], ['Clutch, fitted', 'KSh 70,000 – 160,000', '1–2 days'], ['Gearbox repair', 'KSh 120,000 – 380,000', '4–8 days'], ['Engine overhaul', 'KSh 400,000 – 900,000', '2–3 weeks']],
    detail: ['Chinese trucks need good parts', `<p>HOWO trucks are tough and good value, but quality varies a lot between spare parts. We use parts we have tested and tell you the options and prices, so the repair lasts on heavy tipper and long haul work.</p>`],
    tips: ['Use quality filters, not the cheapest', 'Check air system for leaks', 'Grease all points every service', 'Keep axle oil at the right level'],
    faq: brandFaq('HOWO'),
  },
  'trailer-repair-nairobi': {
    lead: `Trailer repair in Nairobi for flatbed, skeleton, lowbed, tipping and tanker trailers: axles, suspension, air brakes, kingpins, landing legs, lights and wiring, plus welding and chassis repairs.`,
    offer: ['Axle and hub repairs', 'Suspension and equaliser repairs', 'Air brake repairs', 'Kingpin and landing leg repairs', 'Lights and wiring', 'Chassis welding and repairs'],
    prices: [['Trailer inspection', 'KSh 3,000 – 8,000', '1–2 hours'], ['Brake linings, per axle', 'KSh 10,000 – 30,000', 'half day'], ['Suspension bushes, per axle', 'KSh 10,000 – 35,000', 'half day'], ['Landing leg repair', 'KSh 15,000 – 60,000', '1 day']],
    detail: ['Trailers are often forgotten', `<p>Trailers get less attention than the truck pulling them, but trailer brakes, bearings and suspension carry most of the load. Regular checks of bearings, brakes, springs and lights avoid breakdowns and fines on the road.</p>`],
    tips: ['Check hub bearings for heat after trips', 'Inspect trailer brakes at every service', 'Test lights before each trip', 'Grease the kingpin and fifth wheel'],
    faq: [['Which trailers do you repair?', 'Flatbed, skeleton, lowbed, tipping and tanker trailers.'], ['Do you repair trailer brakes?', 'Yes, air brakes and ABS.'], ['Can you weld cracked chassis?', 'Yes.'], ['How do I book?', 'Call or WhatsApp us.']],
  },
  'bus-repair-garages-in-nairobi': {
    lead: `Bus repair in Nairobi for school buses, staff buses, matatus and coaches: engines, gearboxes, brakes, suspension, AC, electrics and body repairs on Isuzu, Hino, Toyota Coaster, Nissan Civilian, Mercedes-Benz and Scania buses.`,
    offer: ['Bus servicing', 'Engine and gearbox repairs', 'Brakes and suspension', 'Electrics and AC', 'Body repairs and painting', 'Seat and interior repairs'],
    prices: [['Bus service', 'KSh 12,000 – 45,000', 'half day'], ['Brake service, per axle', 'KSh 8,000 – 30,000', 'half day'], ['Suspension repair', 'KSh 15,000 – 90,000', '1–2 days'], ['Body panel repair', 'KSh 10,000 – 60,000', '1–3 days']],
    detail: ['Safety and inspection', `<p>Buses carry people, so brakes, steering, tyres, lights and emergency exits must always be right. We do a safety check at every service and repair what is needed before inspection, so buses pass and stay safe.</p>`],
    tips: ['Check brakes and tyres every week', 'Service school buses during holidays', 'Fix lights and indicators at once', 'Keep emergency exits working'],
    faq: [['Which buses do you repair?', 'Isuzu, Hino, Toyota Coaster, Nissan Civilian, Mercedes-Benz, Scania and others.'], ['Do you do bus body repairs?', 'Yes, and painting and branding.'], ['Do you service school buses?', 'Yes, often during school holidays.'], ['How do I book?', 'Call or WhatsApp us.']],
  },
  'truck-fleet-maintenance-kenya': {
    lead: `Truck fleet maintenance in Kenya for transporters, distributors, manufacturers and contractors. We service trucks on schedule, inspect them, keep records and repair faults early, so you spend less on breakdowns and keep trucks on the road.`,
    offer: ['Scheduled servicing for each truck', 'Inspection reports', 'Priority repairs for fleet trucks', 'Records and service reminders', 'Parts planning', 'Body, painting and branding for the fleet'],
    prices: [['Fleet service plan', 'Quoted per fleet', 'monthly or by km'], ['Truck inspection report', 'KSh 2,000 – 6,000', '1 hour'], ['Service, light truck', 'KSh 12,000 – 30,000', 'half day'], ['Service, heavy truck', 'KSh 25,000 – 60,000', '1 day']],
    detail: ['What fleet maintenance gives you', `<p>A plan turns maintenance from a surprise into a schedule. You know when each truck is due and what condition it is in. Our reports flag worn parts before they fail, so you can plan downtime and parts around your deliveries.</p>`],
    tips: ['List every truck with its mileage', 'Agree a response time for breakdowns', 'Review the reports each month', 'Book services on quiet days'],
    faq: [['Who is fleet maintenance for?', 'Any business running several trucks, vans or buses.'], ['How is it priced?', 'Per truck and service interval. We quote after seeing your fleet list.'], ['Do you keep records?', 'Yes, for every truck.'], ['How do I start?', 'Send your fleet list with models and mileage.']],
  },
};
