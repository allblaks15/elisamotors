// In-depth heavy machinery repair pages (rendered by richHtml in services.js).
// Prices are indicative ranges in Kenya; every job is quoted in writing after inspection.

export const HEAVY_STEPS = [
  ['Call-out or drop-off', 'Tell us the machine, model, hours and fault. Machines that cannot be moved are assessed on site; others come to our workshop.'],
  ['Diagnosis and quote', 'We test hydraulics, engine, transmission and electrics, read fault codes and give you a written quote with parts and labour.'],
  ['Repair', 'Our mechanics repair with genuine or quality aftermarket parts, rebuilding pumps, cylinders and engines where that saves you money.'],
  ['Test and handover', 'We pressure test, load test and run the machine before handover, and advise on the next service interval.'],
];
export const HEAVY_WHY = ['Diagnosis before parts are replaced, to keep downtime and cost low', 'Engine, hydraulic, transmission and electrical repairs in one team', 'Genuine and quality aftermarket parts, sourced fast', 'Service plans that fit your project schedule', 'CAT, Komatsu, Hyundai, Volvo, JCB, Hitachi, Doosan and SANY machines'];

export const RICH_HEAVY = {
  'heavy-machinery-repair-nairobi': {
    lead: `Downtime on a machine costs more than the repair. Elisa Motors provides heavy machinery repair in Nairobi for contractors, quarries, farms, factories and plant hire companies, keeping excavators, backhoes, loaders, bulldozers, graders, forklifts, generators and factory machines working, with diagnosis first and a written quote before any work starts.`,
    offer: ['Diagnosis and troubleshooting', 'Engine overhauls and rebuilds', 'Hydraulic pump, valve and cylinder repairs', 'Transmission and powertrain repairs', 'Electrical and ECU diagnostics', 'Undercarriage: tracks, rollers and sprockets', 'Attachment repairs: buckets, arms and booms', 'Routine service and preventive maintenance'],
    prices: [['Diagnostic inspection', 'KSh 8,000 – 25,000', '2–4 hours'], ['250-hour service, excavator', 'KSh 25,000 – 70,000', '1 day'], ['Hydraulic cylinder reseal', 'KSh 25,000 – 120,000', '1–3 days'], ['Hydraulic pump rebuild', 'KSh 150,000 – 600,000', '4–10 days'], ['Engine overhaul, construction machine', 'KSh 400,000 – 1,800,000', '1–3 weeks']],
    detail: ['Preventive maintenance saves the most money', `<p>Most big failures on heavy machinery start small: a weeping hydraulic seal, contaminated oil, a worn bucket pin or a loose track. A service every 250 hours with oil sampling, filter changes, greasing and a full inspection catches these early. We can plan services around your project so machines come off site at quiet times.</p><p>When a machine does fail, we diagnose with pressure tests and fault codes before replacing anything, because hydraulic and engine parts are expensive.</p>`],
    tips: ['Note the machine hours and the exact fault when you call', 'Keep hydraulic oil clean and change filters on time', 'Grease pins and bushes daily on working machines', 'Fix small hydraulic leaks before they damage cylinders'],
    faq: [['Which machines do you repair?', 'Excavators, backhoe loaders, wheel loaders, bulldozers, motor graders, forklifts, cranes, compressors, generators and factory and industrial machines.'], ['Which brands do you work on?', 'CAT, Komatsu, Hyundai, Volvo, JCB, Hitachi, Doosan, SANY and other major brands.'], ['Can you repair on site?', 'Call us with the machine and location; we advise whether the job can be done on site or needs the workshop.'], ['How do I get a quote?', 'Call or WhatsApp us with the machine model, hours, fault and photos.']],
  },
  'excavator-repair-nairobi': {
    lead: `Excavator repair in Nairobi for crawler and wheeled excavators from 5 to 40 tonnes. We fix hydraulic faults, slow or weak movements, engine problems, swing and travel motors, electrical faults and worn undercarriage on CAT, Komatsu, Hyundai, Volvo, Hitachi, Doosan and SANY excavators.`,
    offer: ['Hydraulic pump and control valve repairs', 'Boom, arm and bucket cylinder reseals', 'Swing motor and slew ring repairs', 'Travel motor and final drive repairs', 'Engine repairs and overhauls', 'Undercarriage, pins, bushes and buckets'],
    prices: [['Excavator diagnostic inspection', 'KSh 10,000 – 25,000', '2–4 hours'], ['250-hour service', 'KSh 25,000 – 70,000', '1 day'], ['Bucket cylinder reseal', 'KSh 25,000 – 80,000', '1–2 days'], ['Travel motor repair', 'KSh 120,000 – 450,000', '4–10 days'], ['Main hydraulic pump rebuild', 'KSh 200,000 – 600,000', '5–10 days']],
    detail: ['Slow or weak excavator? Start with the hydraulics', `<p>A slow boom, weak digging or one track losing power usually points to the hydraulic system: a worn pump, a leaking relief valve, internal cylinder leakage or a blocked filter. We pressure test each circuit against the manufacturer figures, which tells us exactly which part is at fault before anything is opened.</p>`],
    tips: ['Check hydraulic oil level and colour daily', 'Replace pins and bushes before they wear the bucket ears', 'Keep tracks correctly tensioned', 'Warm up hydraulics before heavy digging'],
    faq: [['Why is my excavator slow?', 'Common causes are a worn hydraulic pump, relief valve faults, internal cylinder leaks or clogged filters. A pressure test finds the cause.'], ['Do you repair swing and travel motors?', 'Yes, including final drives.'], ['Which excavator brands do you repair?', 'CAT, Komatsu, Hyundai, Volvo, Hitachi, Doosan, SANY, JCB and more.'], ['Can you come to my site?', 'Call us and we will advise on site work or transport to the workshop.']],
  },
  'backhoe-loader-repair-nairobi': {
    lead: `Backhoe loader repair in Nairobi for JCB 3CX and 4CX, CAT 428 and 432, Case and other backhoes. We repair hydraulics, transmissions, brakes, steering, engines and loader and backhoe arms, so your machine is back on site quickly.`,
    offer: ['Hydraulic pump and valve repairs', 'Backhoe and loader cylinder reseals', 'Transmission and torque converter repairs', 'Brake and steering repairs', 'Engine servicing and overhauls', 'Pins, bushes and bucket repairs'],
    prices: [['Backhoe service', 'KSh 20,000 – 55,000', '1 day'], ['Cylinder reseal', 'KSh 20,000 – 70,000', '1–2 days'], ['Brake repair', 'KSh 25,000 – 90,000', '1–2 days'], ['Transmission repair', 'KSh 150,000 – 500,000', '5–10 days']],
    detail: ['Common backhoe faults', `<p>Backhoes work hard on roads, trenches and building sites. We often see worn pins and bushes that make the arm sloppy, leaking cylinders, brake wear from roading, and transmission problems when the machine will not drive under load. Each is diagnosed with tests before parts are ordered.</p>`],
    tips: ['Grease all pivot points daily', 'Check brake performance before roading', 'Do not ride the clutch or inching pedal', 'Replace worn pins early'],
    faq: [['Do you repair JCB backhoes?', 'Yes, including 3CX and 4CX models.'], ['Why does my backhoe lose drive under load?', 'Often low transmission oil, a clutch pack fault or torque converter problem; we test to confirm.'], ['Do you do routine services?', 'Yes, at the manufacturer hour intervals.'], ['How do I book?', 'Call or WhatsApp us with the model and fault.']],
  },
  'wheel-loader-repair-kenya': {
    lead: `Wheel loader repair in Kenya for quarry, aggregate, construction and agricultural loaders. We repair engines, transmissions, axles, hydraulics and brakes on CAT, Komatsu, Volvo, SDLG, LiuGong and other wheel loaders.`,
    offer: ['Transmission and torque converter repairs', 'Axle and differential repairs', 'Hydraulic lift and tilt circuits', 'Brake system repairs', 'Engine repairs and overhauls', 'Bucket, cutting edge and teeth replacement'],
    prices: [['Wheel loader service', 'KSh 25,000 – 70,000', '1 day'], ['Brake repair', 'KSh 30,000 – 120,000', '1–3 days'], ['Axle repair', 'KSh 120,000 – 450,000', '4–10 days'], ['Transmission rebuild', 'KSh 250,000 – 800,000', '1–2 weeks']],
    detail: ['Quarry loaders need tough maintenance', `<p>Loaders in quarries and aggregate yards face dust, heavy loads and long hours. Air filters, transmission oil and axle oil must be changed on time, and tyres checked for cuts. Dusty air quickly wears an engine if the air filter is neglected.</p>`],
    tips: ['Clean or change air filters often in dusty sites', 'Check tyre condition daily', 'Change transmission and axle oil on schedule', 'Replace bucket teeth before the adapters wear'],
    faq: [['Do you repair Chinese wheel loaders?', 'Yes, including SDLG and LiuGong.'], ['Can you rebuild transmissions?', 'Yes.'], ['Do you serve quarries outside Nairobi?', 'Yes. Call us to plan the work.'], ['How long does a repair take?', 'From one day for services to two weeks for a transmission rebuild.']],
  },
  'bulldozer-repair-kenya': {
    lead: `Bulldozer repair in Kenya for CAT D6, D7 and D8, Komatsu D65 and D85, Shantui and other dozers. We repair engines, transmissions, steering clutches, final drives, hydraulics and undercarriage for road builders, farms and mines.`,
    offer: ['Undercarriage: tracks, rollers, idlers and sprockets', 'Final drive repairs', 'Transmission and steering clutch repairs', 'Blade and ripper hydraulics', 'Engine repairs and overhauls', 'Blade and cutting edge repairs'],
    prices: [['Dozer service', 'KSh 35,000 – 90,000', '1 day'], ['Track roller replacement, each', 'KSh 25,000 – 70,000', '1 day'], ['Final drive repair', 'KSh 250,000 – 900,000', '1–2 weeks'], ['Undercarriage rebuild', 'KSh 800,000 – 3,500,000', '1–3 weeks']],
    detail: ['Undercarriage is most of a dozer\'s running cost', `<p>Tracks, rollers, idlers and sprockets wear together, and replacing one part on a worn system speeds up wear on the rest. We measure undercarriage wear and plan replacements so you get the most hours from each set.</p>`],
    tips: ['Keep track tension correct for the ground', 'Clean mud out of the undercarriage daily', 'Avoid unnecessary high-speed reverse', 'Measure undercarriage wear every 500 hours'],
    faq: [['Do you rebuild dozer undercarriages?', 'Yes, with measured wear and planned replacement.'], ['Which dozers do you repair?', 'CAT, Komatsu, Shantui and other brands.'], ['Do you repair final drives?', 'Yes.'], ['Can you work on site?', 'Many jobs, yes. Call us to plan.']],
  },
  'motor-grader-repair-kenya': {
    lead: `Motor grader repair in Kenya for road contractors and county governments. We repair CAT 140 and 120, Komatsu, Volvo and SANY graders: engines, transmissions, tandem drives, circle and moldboard hydraulics, steering and brakes.`,
    offer: ['Circle and moldboard repairs', 'Tandem and final drive repairs', 'Transmission repairs', 'Steering and brake repairs', 'Hydraulic system repairs', 'Engine servicing and overhauls'],
    prices: [['Grader service', 'KSh 30,000 – 80,000', '1 day'], ['Circle drive repair', 'KSh 80,000 – 300,000', '3–7 days'], ['Tandem repair', 'KSh 150,000 – 500,000', '1–2 weeks'], ['Hydraulic cylinder reseal', 'KSh 25,000 – 90,000', '1–2 days']],
    detail: ['Keeping graders on the road', `<p>Graders spend long days on murram and gravel roads, so tandem oil, circle wear and blade linkages need close attention. A grader with play in the circle cannot cut a clean profile. We repair and adjust the circle and moldboard so the machine grades accurately again.</p>`],
    tips: ['Check tandem oil levels regularly', 'Adjust circle wear plates on schedule', 'Replace cutting edges before the moldboard wears', 'Service hydraulics every 500 hours'],
    faq: [['Do you repair CAT graders?', 'Yes, including 120 and 140 series.'], ['Do you work for county governments?', 'Yes, we can quote for fleet and contract maintenance.'], ['Can you repair the circle?', 'Yes, including wear plates and drives.'], ['How do I get a quote?', 'Call or WhatsApp with the model and fault.']],
  },
  'forklift-repair-nairobi': {
    lead: `Forklift repair in Nairobi for warehouses, factories, distributors and ports. We service and repair diesel, LPG and electric forklifts from Toyota, Komatsu, Hyster, Linde, Heli, Hangcha and others, including masts, hydraulics, transmissions, brakes and batteries.`,
    offer: ['Scheduled forklift servicing', 'Mast, chain and fork repairs', 'Lift and tilt hydraulic repairs', 'Transmission and brake repairs', 'Electric forklift battery and motor faults', 'Engine and LPG system repairs'],
    prices: [['Forklift service', 'KSh 8,000 – 25,000', '2–4 hours'], ['Mast chain replacement', 'KSh 15,000 – 60,000', '1 day'], ['Hydraulic cylinder reseal', 'KSh 12,000 – 45,000', '1 day'], ['Transmission repair', 'KSh 60,000 – 250,000', '3–7 days']],
    detail: ['Safety checks matter on forklifts', `<p>Worn mast chains, leaking lift cylinders, weak brakes and damaged forks cause most forklift accidents. Our service includes a safety check of chains, forks, brakes, steering, horn and lights, and we tell you what must be fixed before the forklift goes back into use.</p>`],
    tips: ['Check forks and chains daily', 'Charge electric forklift batteries correctly', 'Never lift above the rated capacity', 'Service every 250 to 500 hours'],
    faq: [['Do you repair electric forklifts?', 'Yes, including batteries, motors and controllers.'], ['Do you offer service contracts?', 'Yes, for warehouses and factories with several forklifts.'], ['Which brands do you repair?', 'Toyota, Komatsu, Hyster, Linde, Heli, Hangcha and more.'], ['Can you service on site?', 'Routine services often can be done at your premises; call us to arrange.']],
  },
  'hydraulic-cylinder-repair-nairobi': {
    lead: `Hydraulic cylinder repair in Nairobi for excavators, loaders, backhoes, tippers, cranes, forklifts and factory machines. We reseal, re-chrome, straighten and rebuild cylinders, and make new rods, glands and pistons where needed.`,
    offer: ['Cylinder resealing with quality seal kits', 'Rod straightening and re-chroming', 'Barrel honing', 'New rods, glands and pistons', 'Pressure testing after repair', 'Tipper and crane ram repairs'],
    prices: [['Small cylinder reseal', 'KSh 8,000 – 25,000', '1 day'], ['Excavator cylinder reseal', 'KSh 25,000 – 80,000', '1–2 days'], ['Rod re-chrome', 'KSh 20,000 – 90,000', '3–5 days'], ['New rod manufacture', 'KSh 40,000 – 180,000', '4–7 days']],
    detail: ['Why cylinders keep leaking', `<p>A cylinder that leaks again soon after resealing usually has a scored or bent rod, or dirt in the oil. New seals on a damaged rod fail fast. We inspect the rod and barrel, straighten or re-chrome the rod when needed, and pressure test before return, so the repair lasts.</p>`],
    tips: ['Fix leaks early before dirt scores the rod', 'Keep hydraulic oil clean', 'Protect rods from impact on site', 'Ask for a pressure test after repair'],
    faq: [['Can you repair tipper rams?', 'Yes, including telescopic front-end rams.'], ['Do you re-chrome rods?', 'Yes, and we straighten bent rods.'], ['How long does a reseal take?', 'Usually one to two days.'], ['Do you pressure test?', 'Yes, every repaired cylinder.']],
  },
  'undercarriage-repair-kenya': {
    lead: `Undercarriage repair in Kenya for excavators and bulldozers: track chains, shoes, rollers, idlers, sprockets and track adjusters. We measure wear, replace what is worn and plan future replacements, so you get the most hours from every set.`,
    offer: ['Undercarriage wear measurement', 'Track chain and shoe replacement', 'Top and bottom roller replacement', 'Idler and sprocket replacement', 'Track adjuster repairs', 'Complete undercarriage rebuilds'],
    prices: [['Undercarriage inspection', 'KSh 8,000 – 20,000', '2–3 hours'], ['Bottom roller, each, fitted', 'KSh 20,000 – 60,000', 'half day'], ['Sprocket pair, fitted', 'KSh 60,000 – 220,000', '1 day'], ['Full undercarriage, 20 t excavator', 'KSh 700,000 – 1,800,000', '3–7 days']],
    detail: ['Plan undercarriage replacement', `<p>Undercarriage can be half of a tracked machine's maintenance cost. Measuring pitch, roller and sprocket wear every 500 hours shows how much life is left and which parts to change together. That avoids replacing new parts early because old ones were left in.</p>`],
    tips: ['Measure wear every 500 hours', 'Keep tension right for the ground conditions', 'Clean packed mud daily', 'Avoid long travel distances on tracks'],
    faq: [['How long does undercarriage last?', 'It depends on ground and use; regular measurement tells you the remaining life.'], ['Do you supply parts?', 'Yes, genuine and quality aftermarket parts.'], ['Can you work on site?', 'Often, yes.'], ['Which machines?', 'Excavators and bulldozers of all major brands.']],
  },
  'generator-repair-nairobi': {
    lead: `Generator repair in Nairobi for diesel standby and prime power generators in homes, offices, hospitals, factories, hotels and sites. We service and repair engines, alternators, control panels, AVRs and changeover switches on Perkins, Cummins, FG Wilson, CAT and other generators.`,
    offer: ['Scheduled generator servicing', 'Engine repairs and overhauls', 'Alternator and AVR repairs', 'Control panel and ATS faults', 'Load bank testing', 'Fuel system and starting problems'],
    prices: [['Generator service, up to 60 kVA', 'KSh 8,000 – 25,000', '2–4 hours'], ['Generator service, 100–500 kVA', 'KSh 25,000 – 80,000', 'half day'], ['AVR replacement', 'KSh 12,000 – 60,000', '2–4 hours'], ['Engine overhaul', 'KSh 150,000 – 900,000', '1–2 weeks']],
    detail: ['Standby generators fail when you need them', `<p>A generator that sits idle can still fail: batteries go flat, fuel goes stale and coolant leaks. Regular servicing, a monthly test run under load and a battery check make sure it starts during a blackout. We set up service schedules for offices, hospitals and factories.</p>`],
    tips: ['Run the generator under load monthly', 'Check the battery and charger', 'Replace fuel filters and drain water from the tank', 'Service by hours or every six months'],
    faq: [['Do you repair industrial generators?', 'Yes, from small standby units to large industrial sets.'], ['Can you service on site?', 'Yes, generator servicing is usually done on site.'], ['Do you repair AVRs and control panels?', 'Yes.'], ['Do you offer service contracts?', 'Yes, with scheduled visits.']],
  },
  'heavy-equipment-engine-overhaul-kenya': {
    lead: `Heavy equipment engine overhaul in Kenya for excavators, loaders, dozers, graders, trucks and generators. We rebuild CAT, Cummins, Komatsu, Perkins, Isuzu, Volvo and Deutz diesel engines, with machining, new parts and a test run before the engine goes back to work.`,
    offer: ['In-frame and out-of-frame overhauls', 'Cylinder head reconditioning', 'Crankshaft grinding and line boring', 'Injector and fuel pump calibration', 'Turbocharger rebuilds', 'Cooling system repairs'],
    prices: [['Top overhaul (cylinder head)', 'KSh 150,000 – 450,000', '5–10 days'], ['In-frame overhaul', 'KSh 400,000 – 1,200,000', '1–2 weeks'], ['Out-of-frame overhaul', 'KSh 600,000 – 1,800,000', '2–3 weeks'], ['Injector set calibration', 'KSh 60,000 – 250,000', '2–4 days']],
    detail: ['When to overhaul a machine engine', `<p>Blow-by, high oil consumption, low power, hard starting and coolant in the oil are signs an engine needs attention. An oil sample and compression test show how worn it is. An in-frame overhaul can often be done without removing the engine, which saves time and cost.</p>`],
    tips: ['Take oil samples at every service', 'Change air filters often in dusty sites', 'Do not ignore white or blue smoke', 'Run the engine in gently after an overhaul'],
    faq: [['How much is a heavy equipment engine overhaul?', 'From about KSh 400,000 for an in-frame overhaul, depending on the engine and parts.'], ['Can you overhaul in the machine?', 'Often, yes, with an in-frame overhaul.'], ['Which engines do you rebuild?', 'CAT, Cummins, Komatsu, Perkins, Isuzu, Volvo, Deutz and more.'], ['Do you test after the overhaul?', 'Yes, every rebuilt engine is run and checked.']],
  },
};
