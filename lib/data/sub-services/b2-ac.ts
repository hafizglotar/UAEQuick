import type { SubService } from '../subServices';

/** Topical map batch 2 (2026-12-10). Prices only from the parent's pricing rows. */
export const b2_ac: SubService[] = [
  {
    parent: 'ac-repair',
    slug: 'central-ac-repair',
    name: 'Central & Ducted AC Repair',
    title: 'Central & Ducted AC Repair in Dubai | From AED 200 | UAE Quick',
    metaDescription:
      'Central and ducted AC repair in Dubai from AED 200: fan coil units, thermostats, chiller-fed systems, weak airflow and warm rooms in villas and towers.',
    h1: 'Central and Ducted AC Repair in Dubai',
    answer:
      'Central and ducted AC repair in Dubai from UAE Quick starts from AED 200 for diagnosis and labour, with parts quoted before they are fitted. The technician checks the fan coil unit, thermostat, filters, drain and duct runs that feed each room, and tells you which faults are yours to fix and which belong to the building chiller.',
    priceItems: ['AC Repair', 'AC Duct Cleaning', 'Annual Maintenance'],
    body: [
      { type: 'h2', text: 'How a ducted system differs from a split unit' },
      { type: 'p', text: 'Most villas and almost every tower in Dubai cool the home through a central system rather than wall-mounted splits. A fan coil unit (FCU) sits above a false ceiling, usually in a corridor or bathroom, and pushes air through ducts to a grille in each room. In a villa the cold comes from an outdoor package unit on the roof or in the garden. In a tower it usually comes as chilled water from the building plant, which is why the bill arrives from a district cooling provider rather than only through DEWA.' },
      { type: 'p', text: 'That layout changes what can go wrong. There is no outdoor unit on your balcony to inspect, the moving parts are hidden in the ceiling, and one fault can leave two rooms warm while the rest of the home is fine. It also changes who is responsible: the FCU, thermostat, filters, ducts and drain inside your home are yours; the chiller plant and the risers in the building are not. Our [AC repair team](/services/ac-repair) works on everything inside the apartment or villa.' },
      { type: 'h2', text: 'Faults we repair on central systems' },
      { type: 'ul', items: [
        'Weak airflow from one or more grilles: a blocked filter, a collapsed flexible duct, a loose grille damper or a fan motor running slow.',
        'Cold air in some rooms and warm air in others: duct leaks above the ceiling, a damper stuck shut, or an undersized return.',
        'The FCU runs but the air is not cold: in a chiller building, a stuck or scaled two-way valve or a strainer blocked with sediment; in a villa, a refrigerant or compressor fault on the package unit.',
        'Water marks on the ceiling under the unit: a blocked condensate drain or a drain tray that has rusted through. See the [AC water leak repair](/services/ac-repair/water-leak-repair) page for how that visit works.',
        'Thermostat not responding or reading wrongly: a failed sensor, dead batteries or a wiring fault at the FCU.',
        'Rattling or grinding from the ceiling: a worn fan bearing, a loose blower wheel or a duct panel vibrating against its frame.',
      ] },
      { type: 'h2', text: 'What the visit involves' },
      { type: 'p', text: 'The technician opens the access hatch to the FCU and checks the filter, the coil face, the blower and the drain tray before touching anything else, because the cheapest faults live there. Next come the thermostat and its sensor, then the valve or refrigerant side depending on the system. If airflow is the complaint, the grilles are measured room by room so the problem duct can be traced rather than guessed.' },
      { type: 'p', text: 'Diagnosis and labour start from AED 200. Where a part is needed, you get the price in writing before it is fitted, and the 30-day guarantee covers the work. Where the fault sits on the building side, such as a chiller that is not supplying cold water, you get that in writing too, so you can take it to the facilities team instead of paying for a repair that cannot fix it.' },
      { type: 'h3', text: 'When duct cleaning is the real fix' },
      { type: 'p', text: 'If every grille is weak and the filter is clean, the ducts themselves are often lined with dust that has built up over years. That is a cleaning job rather than a repair, and it is priced per duct line on the [AC duct cleaning](/services/ac-repair/duct-cleaning) page. The technician will tell you which of the two you need rather than booking both.' },
      { type: 'h2', text: 'Keeping a ducted system out of trouble' },
      { type: 'p', text: 'Ducted systems fail quietly because nobody sees them. Filters sit above the ceiling and get forgotten, drains clog slowly, and the first sign is a stain or a warm room in July. Changing or washing filters every month in summer is the single most useful habit; our guide to [cleaning AC filters yourself](/blog/clean-ac-filter) covers the FCU type. For villas with a package unit, a scheduled service before the heat arrives catches gas and capacitor problems early. The [pre-summer AC checklist](/blog/pre-summer-ac-checklist) lists what to check, and an [annual maintenance contract](/services/ac-repair/maintenance-contract) does it for you.' },
      { type: 'p', text: 'For a visit today, book before 4 PM. We cover ducted villas in Arabian Ranches, Emirates Hills and Mirdif as well as chiller-fed towers in Dubai Marina, JLT and Business Bay. How the same-day booking works is explained on the [booking page](/same-day).' },
    ],
    faqs: [
      { q: 'How much does central AC repair cost in Dubai?', a: 'Diagnosis and labour start from AED 200. Parts such as a fan motor, valve, thermostat or drain tray are quoted in writing before they are fitted, and the work carries a 30-day guarantee. There is no call-out fee.' },
      { q: 'Is the problem my FCU or the building chiller?', a: 'If the fan runs and air moves but is not cold, and the whole building is warm, it is usually the chiller plant. If only your home is affected, the fault is normally in your FCU valve, strainer or thermostat. The technician checks the water temperature at the FCU and tells you which it is.' },
      { q: 'Can you repair ducted AC in a villa with a roof package unit?', a: 'Yes. Villa package units are repaired like large split systems: refrigerant, compressor, capacitors, fan motors and the indoor fan coil. The ducts, dampers and grilles inside the villa are covered too.' },
      { q: 'Why is one room much warmer than the others?', a: 'Most often a flexible duct has sagged, kinked or come loose above the ceiling, or a damper for that room is stuck. Occasionally the room was always under-supplied and needs a damper adjustment on the other branches. Measuring airflow at each grille finds the cause.' },
      { q: 'Do I need duct cleaning or a repair?', a: 'If every grille is weak with a clean filter, the ducts are probably dirty and cleaning is the fix. If one grille is weak or air is not cold, it is a repair. The technician checks before recommending either.' },
    ],
    areas: ['dubai-marina', 'arabian-ranches', 'business-bay', 'emirates-hills'],
  },
];
