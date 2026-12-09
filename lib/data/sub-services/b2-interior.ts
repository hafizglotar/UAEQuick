import type { SubService } from '../subServices';

/**
 * Topical map batch 2 (2026-12-10): interior design sub-service pages.
 * The parent has no fixed prices. Every page says the consultation is free
 * and the work is quoted per project after a site visit; no figures appear.
 */
export const b2_interior: SubService[] = [
  {
    parent: 'interior-design',
    slug: 'apartment',
    name: 'Apartment Interior Design',
    title: 'Apartment Interior Design in Dubai | Free Consult | UAE Quick',
    metaDescription:
      'Apartment interior design in Dubai for studios to three-beds: layout, storage, lighting, joinery and fit-out by one team. Free consultation, quoted per project.',
    h1: 'Apartment Interior Design in Dubai',
    answer:
      'Apartment interior design in Dubai from UAE Quick starts with a free site consultation. A designer measures the flat, agrees a brief and budget range, then produces a layout and 3D visuals before anything is built. Joinery, fit-out and building-management approvals are handled by the same team, and the whole project is quoted per project in an itemised proposal.',
    priceItems: ['Design Consultation', 'Concept & 3D Package', 'Apartment Redesign'],
    body: [
      { type: 'h2', text: 'What apartment design in Dubai has to solve' },
      { type: 'p', text: 'Most Dubai apartments are handed over as a developer shell: white walls, a basic kitchen, downlights in a grid and almost no storage. The layout suits nobody in particular. Tower flats add their own constraints, from the chiller fan-coil unit boxed into a false ceiling to a single service riser that fixes where the kitchen and bathrooms can go. Good apartment design works inside those limits rather than fighting them.' },
      { type: 'p', text: 'The brief is usually the same three things: more storage without the rooms feeling smaller, better light and a layout that matches how you actually live, whether that is working from home, hosting or raising children. Our [interior design team](/services/interior-design) starts from those questions, not from a style catalogue.' },
      { type: 'h3', text: 'Common apartment projects' },
      { type: 'ul', items: [
        'Full redesign of a resale flat: new kitchen, wardrobes, flooring, lighting and paint.',
        'Open-plan conversion where a non-structural kitchen wall comes down and a breakfast bar goes in.',
        'Storage-led upgrades: floor-to-ceiling wardrobes, a utility cupboard, a built-in TV wall.',
        'A home-office corner or a second bedroom that converts into a study.',
        'Lighting and ceiling work: replacing the grid of downlights with layered lighting and a tidy false ceiling.',
      ] },
      { type: 'h2', text: 'How the project runs' },
      { type: 'p', text: 'The first visit is free. The designer measures, photographs and talks through the brief, then gives you a direction and a realistic budget range on the spot. If you want to go ahead, the next step is a concept and 3D package: a measured layout, material and colour boards and photoreal visuals of the main rooms. You sign off on those before any joinery is ordered.' },
      { type: 'p', text: 'Fit-out follows with one project lead managing the trades on site. Because the same team does the design and the build, there is no gap where the joiner blames the designer or the contractor blames the drawings. The itemised proposal is the fixed price, and the workmanship carries our 30-day guarantee. If part of the job is simply fresh walls, our [apartment painting](/services/painting/apartment) page explains how that is priced on its own.' },
      { type: 'h3', text: 'Building rules in towers' },
      { type: 'p', text: 'Every tower has fit-out rules: working hours, a refundable deposit, a no-objection certificate for anything beyond paint, service-lift bookings and sometimes a list of approved contractors. We handle the paperwork as part of the project. If you want to understand the process before you start, read our guide to [renovation NOCs in Dubai](/blog/renovation-noc-dubai).' },
      { type: 'h2', text: 'Making a small flat feel bigger' },
      { type: 'p', text: 'In studios and one-beds the design decisions are about proportion. Fewer, larger pieces of furniture read calmer than many small ones. Joinery that runs floor to ceiling in the same colour as the wall disappears; a mid-height wardrobe in a contrasting colour does not. Mirrors opposite the window, a consistent floor throughout and lighting at three heights all make a room feel larger without moving a wall. There are more ideas in our [small apartment design guide](/blog/small-apartment-design-ideas).' },
      { type: 'h2', text: 'Where we work' },
      { type: 'p', text: 'We design apartments across the 14 Dubai communities we serve, from the towers of Dubai Marina, JLT and Business Bay to the lower-rise blocks of JVC and Motor City. The free consultation can usually be booked for the same day if you call before 4 PM, and the full [pricing page](/pricing) shows how our other services are charged.' },
    ],
    faqs: [
      { q: 'How much does apartment interior design cost in Dubai?', a: 'There is no fixed figure because scope and finish level vary so much. The first consultation is free, and after the site visit you receive an itemised proposal covering design, joinery and fit-out. Nothing is built until you approve that price.' },
      { q: 'Can you redesign a rented apartment?', a: 'Yes, within what the tenancy and the building allow. Paint, lighting, loose furniture and freestanding joinery are usually fine. Anything fixed or structural needs the landlord\'s written consent and a building NOC, which we help you obtain.' },
      { q: 'Do I need to move out during the work?', a: 'For a light refresh, no. For a full redesign with a new kitchen and flooring most clients move out for the build phase because of dust and noise. We give you a phased timeline with the proposal so you can plan.' },
      { q: 'Do you produce 3D visuals before building?', a: 'Yes. The concept and 3D package shows the main rooms as photoreal images with the actual materials and colours, so you approve the look before any joinery is ordered.' },
    ],
    areas: ['dubai-marina', 'jlt', 'business-bay', 'jvc'],
  },

  {
    parent: 'interior-design',
    slug: 'villa',
    name: 'Villa Interior Design',
    title: 'Villa Interior Design in Dubai | Design & Fit-Out | UAE Quick',
    metaDescription:
      'Villa interior design in Dubai: whole-house concepts, kitchens, majlis and outdoor rooms with fit-out managed by one team. Free consultation, quoted on site.',
    h1: 'Villa Interior Design in Dubai',
    answer:
      'Villa interior design in Dubai from UAE Quick covers the whole house: layout changes, kitchen and bathroom design, custom joinery, lighting, flooring and the outdoor living areas. It begins with a free site consultation, moves to a concept and 3D package you approve, and the fit-out is then quoted on site and delivered by one project lead with a 30-day workmanship guarantee.',
    priceItems: ['Design Consultation', 'Villa Interior', 'Concept & 3D Package'],
    body: [
      { type: 'h2', text: 'Why villas are a different design job' },
      { type: 'p', text: 'A villa is not a large apartment. There are more rooms doing more jobs, a staircase that sets the tone of the house, a majlis or formal living room that is used differently from the family room, maids\' and drivers\' rooms, and a garden and terrace that are part of the living space for half the year. The design has to tie all of that together while each zone still works on its own.' },
      { type: 'p', text: 'Dubai villa communities also come with rules. Arabian Ranches, Emirates Hills, Palm Jumeirah and Jumeirah each have their own guidelines on façade changes, extensions and external finishes, and developer approval is needed for anything structural. Interior work is far freer, which is where our [interior design service](/services/interior-design) does most of its villa projects.' },
      { type: 'h3', text: 'Typical villa scopes' },
      { type: 'ul', items: [
        'Whole-house redesign of an older villa: kitchen, bathrooms, flooring, joinery, lighting and paint in one programme.',
        'Ground-floor rework: opening the kitchen to the family room, a new majlis layout, a staircase refinish.',
        'Master suite with walk-in wardrobe and a redesigned bathroom.',
        'Indoor-outdoor living: a shaded terrace, outdoor kitchen and lighting that reads as one space with the living room.',
        'Children\'s rooms, a study and a home gym or cinema room in an unused bedroom.',
      ] },
      { type: 'h2', text: 'The process from first visit to handover' },
      { type: 'p', text: 'The free consultation is a walk through every room. The designer measures, notes the services and the structure, and listens to how the household uses the house. You get a direction and a budget range before leaving. The concept and 3D package follows: plans for each floor, material boards and photoreal visuals of the main spaces.' },
      { type: 'p', text: 'Fit-out is quoted on site once the concept is approved, because a villa price depends entirely on scope and finish. The proposal is itemised room by room so you can phase the work if you prefer. One project lead manages joinery, flooring, electrical, plumbing and decoration on site. If repainting is a large part of your project, our [villa painting](/services/painting/villa) page shows how that element is priced.' },
      { type: 'h3', text: 'Living in the house during the work' },
      { type: 'p', text: 'Most villa clients stay in the house and we phase the work by floor or by wing. Dust control, protecting floors and keeping one working kitchen and bathroom at all times are planned at the start. Noisy work is scheduled within the community\'s permitted hours.' },
      { type: 'h2', text: 'Designing for the Dubai climate' },
      { type: 'p', text: 'Heat, dust and strong sun shape villa interiors more than any style trend. Light floors show less dust than dark ones. Solar film or louvred shading on west-facing glass protects fabrics and lowers the cooling load. Outdoor furniture and finishes need to survive summer unattended. We specify materials that look good after three Dubai summers, not just on handover day. For a broader look at which styles suit the city, see our guide to [interior styles that work in Dubai](/blog/interior-styles-dubai).' },
      { type: 'p', text: 'We design villas across Arabian Ranches, Emirates Hills, Palm Jumeirah, Jumeirah, Mirdif and the other communities we cover. Book the free consultation before 4 PM for a visit the same day where a designer is available.' },
    ],
    faqs: [
      { q: 'How is a villa interior design project priced?', a: 'The consultation is free. The fit-out is quoted on site after the concept is agreed, as an itemised, room-by-room proposal. The price depends on scope, materials and finish level, and it is fixed before work starts.' },
      { q: 'Can you handle developer and community approvals?', a: 'Yes. Interior work rarely needs more than a community NOC, but where a project touches the façade, structure or external areas we prepare and submit the drawings and documents the developer or master community requires.' },
      { q: 'Do you design outdoor areas too?', a: 'Yes. Terraces, outdoor kitchens, shaded seating and garden lighting are designed as part of the house. For the planting and irrigation itself we work alongside our garden maintenance team.' },
      { q: 'How long does a full villa redesign take?', a: 'It depends on scope and approvals. A concept and 3D package takes around two to three weeks; the build phase for a whole villa is longer than for an apartment and is set out in the project timeline that comes with the proposal.' },
    ],
    areas: ['arabian-ranches', 'emirates-hills', 'palm-jumeirah', 'jumeirah'],
  },

  {
    parent: 'interior-design',
    slug: 'fit-out',
    name: 'Fit-Out',
    title: 'Fit-Out Company in Dubai | Design, Build & Approvals | UAE Quick',
    metaDescription:
      'Turnkey fit-out in Dubai for homes, offices, cafés and shops: one team for design, joinery, MEP, build and approvals. Free consultation, quoted per project.',
    h1: 'Fit-Out Company in Dubai',
    answer:
      'UAE Quick is a fit-out company in Dubai that takes a space from drawings to handover: joinery, partitions, ceilings, flooring, electrical, plumbing, air-conditioning adjustments and decoration, with the authority and building-management approvals handled. The first consultation is free and every project is quoted per project as an itemised proposal before work begins.',
    priceItems: ['Design Consultation', 'Restaurant / Café Fit-Out', 'Office Fit-Out'],
    body: [
      { type: 'h2', text: 'What a fit-out covers' },
      { type: 'p', text: 'Fit-out is the construction stage of an interior project: everything that turns an empty or dated space into a finished one. In Dubai the term is used for homes as well as commercial units. A typical scope includes gypsum partitions and false ceilings, flooring, custom joinery, electrical and lighting, plumbing, adjustments to the air-conditioning, painting and the final fix of fittings and furniture.' },
      { type: 'p', text: 'The difference between a fit-out company and a collection of separate trades is coordination. One project lead sequences the work so the electrician is not waiting for the ceiling and the joiner is not fitting wardrobes before the floor goes down. Our [interior design team](/services/interior-design) runs design and build together, so the drawings the site team works from are the ones you approved.' },
      { type: 'h3', text: 'Spaces we fit out' },
      { type: 'ul', items: [
        'Apartments and villas, from a single room to a whole-house programme.',
        'Offices: open-plan workspaces, meeting rooms, reception and branding areas.',
        'Restaurants and cafés, including back-of-house layouts that pass inspection.',
        'Retail units and kiosks in malls and community centres.',
        'Clinics, salons and studios where authority rules shape the layout.',
      ] },
      { type: 'h2', text: 'Approvals: who signs off what' },
      { type: 'p', text: 'Commercial fit-outs in Dubai need approval from the authority responsible for the plot: Dubai Municipality for most of the city, Trakhees for Nakheel developments, the Dubai Development Authority for its zones, or the relevant free zone. Building management adds its own layer: a fit-out deposit, working hours, insurance, a method statement and sign-off at the end. Residential work in towers needs a no-objection certificate from the building for anything beyond paint.' },
      { type: 'p', text: 'We prepare and submit the drawings and documents and schedule inspections so the project is not held up at the end. Our guide to [renovation NOCs](/blog/renovation-noc-dubai) explains the residential side in detail, and the [move-in and move-out permit guide](/blog/move-in-permit-noc-dubai) covers what towers ask for when furniture and materials come in.' },
      { type: 'h2', text: 'How a fit-out project is priced and run' },
      { type: 'p', text: 'Every fit-out is quoted per project after a free site visit, because the cost depends on the size of the space, the state it is in, the finish level and the approvals needed. You receive an itemised proposal by trade and by area, which makes it easy to phase or trim scope. The price is fixed once agreed, and the workmanship is covered by our 30-day guarantee.' },
      { type: 'ol', items: [
        'Free consultation and measured survey of the space.',
        'Concept, layout and 3D visuals, approved by you.',
        'Approvals submitted to the authority and building management.',
        'Build phase run by one project lead, with weekly progress updates.',
        'Snagging, final inspection and handover.',
      ] },
      { type: 'h3', text: 'Partitions and ceilings on their own' },
      { type: 'p', text: 'If you only need a partition wall or a false ceiling rather than a full fit-out, those jobs are priced separately through our painting and partitions service; see the [painting service page](/services/painting) for the published rates. For whole-office projects, our [office interior design](/services/interior-design/office) page describes the workplace-specific side.' },
    ],
    faqs: [
      { q: 'What does a fit-out company do that a contractor does not?', a: 'A fit-out company coordinates every trade and the approvals under one contract and one project lead, working from approved drawings. A general contractor typically builds what they are given and leaves design, joinery and permits to you.' },
      { q: 'How long do fit-out approvals take in Dubai?', a: 'It varies by authority, building and scope, so we do not quote a fixed period. We submit as early as possible, usually while the concept is being finalised, and build the realistic approval window into the project timeline you receive with the proposal.' },
      { q: 'Can you fit out a space while the business keeps trading?', a: 'Often, yes, by phasing the work and using out-of-hours slots where the building allows. We agree the phasing plan with you before pricing so the disruption is costed in.' },
      { q: 'Is the fit-out guaranteed?', a: 'Yes. The workmanship is covered by our 30-day guarantee, and the price in the itemised proposal is fixed before the build starts.' },
    ],
    areas: ['business-bay', 'downtown-dubai', 'jlt', 'al-barsha'],
  },

  {
    parent: 'interior-design',
    slug: 'living-room',
    name: 'Living Room Design',
    title: 'Living Room Design in Dubai | Layout, Light & Joinery | UAE Quick',
    metaDescription:
      'Living room design in Dubai: layouts that work with the TV, the view and the AC, built-in media walls, layered lighting and sun-proof fabrics. Free consult.',
    h1: 'Living Room Design in Dubai',
    answer:
      'Living room design in Dubai from UAE Quick starts with a free consultation at your home. The designer resolves the layout around the window, the television and the air-conditioning, then specifies a built-in media wall, layered lighting, flooring, curtains and furniture, with 3D visuals before anything is ordered. Joinery and fit-out are quoted per project in one itemised proposal.',
    priceItems: ['Design Consultation', 'Concept & 3D Package', 'Apartment Redesign'],
    body: [
      { type: 'h2', text: 'The living room problems we see most' },
      { type: 'p', text: 'Dubai living rooms tend to share a few faults. The room is long and narrow with the only window at one end, so half of it is dark. The television and the view compete for the same wall. The fan-coil unit or split AC blows directly onto the sofa. Strong afternoon sun fades fabrics and heats the room. And storage is an afterthought, so toys, cables and paperwork end up on every surface.' },
      { type: 'p', text: 'Each of these has a design answer. Our [interior design team](/services/interior-design) treats the living room as the most-used space in the home and starts with how the family sits, watches, eats and hosts rather than with a colour.' },
      { type: 'h3', text: 'Layout first' },
      { type: 'ul', items: [
        'Decide the main view: the window or the screen. In most Dubai towers the view wins and the TV goes on the side wall at an angle the sofa can still see.',
        'Pull the sofa off the wall. A metre of space behind it with a console or a low bookshelf makes a long room read as two zones.',
        'Keep the AC airflow in mind: nobody wants to sit under the outlet, and curtains should not block the return air.',
        'Use one large rug to anchor the seating rather than several small ones.',
      ] },
      { type: 'h2', text: 'Built-in media walls and storage' },
      { type: 'p', text: 'A built-in media wall is the single most requested living room element. Done well it hides cables, the set-top box and the router, gives closed storage below and open shelving above, and frames the television so it does not dominate when switched off. It is custom joinery, so it is built to the exact wall, ceiling height and screen size. A wall-mounted screen with no joinery is a simpler job that our handyman team handles separately; see [TV mounting](/services/handyman-plumber/tv-mounting).' },
      { type: 'h2', text: 'Lighting at three heights' },
      { type: 'p', text: 'The developer grid of downlights is the reason so many living rooms feel flat. We design lighting in three layers: concealed cove or ceiling lighting for general brightness, wall lights or pendants for the middle of the room, and table or floor lamps at seating height. Dimmers on each layer let the room change from a bright family afternoon to a dinner with friends. Smart switches are a straightforward addition; our electricians fit them as part of the project or on their own.' },
      { type: 'h2', text: 'Fabrics and finishes for the climate' },
      { type: 'p', text: 'West- and south-facing rooms get hours of direct sun. Performance fabrics, solar film on the glass and lined curtains or sheer-plus-blackout combinations protect sofas and keep the room cooler. Light, matte floors show less dust than dark gloss ones. A feature wall in a deeper colour or a textured panel adds depth without darkening the room; our [feature wall](/services/painting/feature-wall) page covers the painted and panelled options.' },
      { type: 'p', text: 'For the style direction itself, from warm minimal to contemporary Arabic, our guide to [interior styles that suit Dubai homes](/blog/interior-styles-dubai) walks through what each looks like in practice. The consultation is free and can often be booked for the same day if you call before 4 PM.' },
    ],
    faqs: [
      { q: 'How much does a living room redesign cost?', a: 'It depends on whether the project is furniture and lighting only or includes a built-in media wall, new flooring and ceiling work. After the free consultation you get an itemised proposal so you can see what each element costs and adjust the scope.' },
      { q: 'Can you design around my existing sofa and furniture?', a: 'Yes. Many living room projects keep the main pieces and change the layout, lighting, storage and finishes around them. Tell the designer what stays and the concept is built from there.' },
      { q: 'Do you build the media wall yourselves?', a: 'Yes. Media walls, shelving and storage are custom joinery made to your measurements and finished to match the concept, then installed by our fit-out team.' },
      { q: 'Will the work disturb the rest of the apartment?', a: 'A living room project is usually contained to that room with floors and doorways protected. Dusty work such as ceiling changes is scheduled first and cleaned before joinery arrives.' },
    ],
    areas: ['downtown-dubai', 'dubai-marina', 'palm-jumeirah', 'jumeirah'],
  },

  {
    parent: 'interior-design',
    slug: 'bedroom',
    name: 'Bedroom Design',
    title: 'Bedroom Design in Dubai | Wardrobes, Light & Calm | UAE Quick',
    metaDescription:
      'Bedroom design in Dubai: master suites and children\'s rooms with built-in wardrobes, real blackout, quiet AC placement and layered lighting. Free consultation.',
    h1: 'Bedroom Design in Dubai',
    answer:
      'Bedroom design in Dubai from UAE Quick begins with a free consultation at your home. The designer plans the bed position around the window and the air-conditioning, designs built-in wardrobes or a walk-in, specifies blackout and shading for the strong sun, and layers the lighting for reading and getting ready. Custom joinery and fit-out are quoted per project after the visit.',
    priceItems: ['Design Consultation', 'Concept & 3D Package', 'Villa Interior'],
    body: [
      { type: 'h2', text: 'What a Dubai bedroom needs to get right' },
      { type: 'p', text: 'Sleep in Dubai is about three things: darkness, temperature and quiet. Sunrise is early and bright for most of the year, so blackout that actually seals the window matters more than in most cities. The air-conditioning runs all night for months, so the outlet should not blow across the bed and the unit should be the quiet type. And towers and busy roads make acoustic curtains and solid wardrobe backs on shared walls worthwhile.' },
      { type: 'p', text: 'After that comes storage. Dubai wardrobes fill fast because the climate needs two sets of clothes and the shops are good. A built-in wardrobe designed around what you actually own, with the right mix of hanging, shelves and drawers, is the most useful thing our [interior design team](/services/interior-design) adds to a bedroom.' },
      { type: 'h3', text: 'Master bedrooms and suites' },
      { type: 'ul', items: [
        'Bed wall as the focal point: a padded headboard panel, integrated bedside lighting and hidden sockets for charging.',
        'Walk-in or built-in wardrobes with internal lighting, a dressing mirror and a place for luggage.',
        'A redesigned en-suite planned with the bedroom so finishes and lighting flow between them.',
        'Sheer-plus-blackout curtains on a ceiling-recessed track, or motorised blinds in the pocket.',
        'Dimmable lighting in zones: ceiling, bedside and wardrobe.',
      ] },
      { type: 'h3', text: 'Children\'s and guest rooms' },
      { type: 'p', text: 'Children\'s rooms are designed to grow: a bed that lasts past the toddler years, a desk zone that works for homework later, closed storage for toys now and books later, and durable, washable finishes. Guest rooms double as a study or a dressing room for most of the year, so a wall bed or a wardrobe with a desk return earns its space.' },
      { type: 'h2', text: 'Finishes that suit the climate' },
      { type: 'p', text: 'Light, matte wall colours stay cool-looking and show less dust than dark ones. Natural fabrics breathe better in a room that is air-conditioned all night. Wood or wood-effect flooring is warmer underfoot than tile at 6 AM in January; if the floor stays tiled, a large rug under and around the bed does the same job. If the room only needs a new colour, our [single room painting](/services/painting) rates are on the painting page.' },
      { type: 'h2', text: 'From consultation to handover' },
      { type: 'p', text: 'The first visit is free: measurements, a look at what you store, how you use the room and the direction you like. You then approve a layout and 3D visuals before any wardrobe is ordered. Joinery is made to measure and installed by our fit-out team, with electrical and decoration coordinated by one project lead and covered by our 30-day workmanship guarantee. The [apartment interior design](/services/interior-design/apartment) and [villa interior design](/services/interior-design/villa) pages explain how a bedroom fits into a larger project.' },
    ],
    faqs: [
      { q: 'How much does a bedroom redesign cost in Dubai?', a: 'The consultation is free and the project is quoted per room after the visit. The main cost drivers are the size of the wardrobe joinery and whether the en-suite or the flooring is included. The proposal is itemised so you can decide.' },
      { q: 'Can you build a walk-in wardrobe in an apartment?', a: 'Often, yes. A generous master bedroom can give up a strip along one wall, or an adjoining small room can be converted. The designer will tell you at the consultation whether the dimensions work.' },
      { q: 'Do you handle blackout curtains and blinds?', a: 'Yes. Curtains, blinds, tracks and motorisation are specified as part of the design and installed with the joinery so the ceiling pocket and the wardrobe line up.' },
      { q: 'Can the work be done while we sleep in the room?', a: 'For paint and curtains, yes. For wardrobe joinery and electrical changes most clients use another room for a few nights because of dust and noise. The timeline with your proposal shows how many nights that is.' },
    ],
    areas: ['jvc', 'arabian-ranches', 'mirdif', 'motor-city'],
  },

  {
    parent: 'interior-design',
    slug: 'office',
    name: 'Office Interior Design',
    title: 'Office Interior Design in Dubai | Workspace Fit-Out | UAE Quick',
    metaDescription:
      'Office interior design in Dubai: space planning, meeting rooms, reception and branding, acoustics and lighting, fit-out and approvals handled. Free consult.',
    h1: 'Office Interior Design in Dubai',
    answer:
      'Office interior design in Dubai from UAE Quick covers space planning, workstation layouts, meeting rooms, reception and brand areas, acoustics, lighting and the fit-out itself, with building-management and authority approvals handled. It starts with a free consultation at the unit and is quoted per project as an itemised proposal, with one project lead running the build.',
    priceItems: ['Design Consultation', 'Office Fit-Out', 'Concept & 3D Package'],
    body: [
      { type: 'h2', text: 'What Dubai offices are asking for' },
      { type: 'p', text: 'Office briefs have changed. Fewer fixed desks and more meeting and focus rooms, a reception that carries the brand for visiting clients, video-call rooms with proper acoustics and lighting, and a pantry that doubles as a social space. Many companies are also moving into shell-and-core units in Business Bay, JLT and Downtown that arrive with nothing but a raised floor and a ceiling grid.' },
      { type: 'p', text: 'Our [interior design team](/services/interior-design) runs office projects from the first measured survey to the handover inspection, so the design, the drawings for approval and the build all come from one place.' },
      { type: 'h3', text: 'Typical scope' },
      { type: 'ul', items: [
        'Space planning: headcount, desk ratios, meeting room count and sizes, circulation and storage.',
        'Partitions and ceilings: glass or solid meeting rooms, acoustic treatment, feature ceilings in client areas.',
        'Reception and branding: desk, signage, wall graphics and lighting that match the brand guidelines.',
        'Workstations, task lighting and power and data distribution.',
        'Pantry, prayer room, store and server room laid out to the authority\'s requirements.',
      ] },
      { type: 'h2', text: 'Approvals for office fit-outs' },
      { type: 'p', text: 'An office fit-out in Dubai needs approval from the authority that governs the building: Dubai Municipality, Trakhees, the Dubai Development Authority or the relevant free zone, depending on where the tower sits. The building management then has its own fit-out manual with working hours, deposits, insurance and inspection stages. Fire and life-safety requirements shape where partitions, exits and detectors go, so they are designed in from the start rather than fixed afterwards.' },
      { type: 'p', text: 'We prepare the drawings and documents, coordinate with the building\'s consultant where one is appointed, and schedule the inspections. The [fit-out](/services/interior-design/fit-out) page explains the build stage in more detail.' },
      { type: 'h2', text: 'Design decisions that pay back' },
      { type: 'p', text: 'Three things make the biggest difference day to day. Acoustics: open-plan offices need absorbent ceilings, soft finishes and properly sealed meeting rooms or every call leaks. Lighting: a mix of indirect general light and task light reduces glare on screens and looks far better on camera than a grid of downlights. Daylight: desks near the glass, meeting rooms and stores towards the core, and shading on the sun-facing façade so the AC is not fighting the window all afternoon.' },
      { type: 'h3', text: 'Phasing while you work' },
      { type: 'p', text: 'Refurbishing an occupied office is common. We phase by zone and use evening and weekend slots within the building\'s rules so the team keeps working. Where the office is relocating, our movers handle the move itself; the [office movers](/services/movers-packers) page covers that, and the [renovation NOC guide](/blog/renovation-noc-dubai) explains the permissions landlords and buildings ask for.' },
      { type: 'p', text: 'The consultation is free and the fit-out is quoted per project after the survey, with the price fixed before work begins and the workmanship covered by our 30-day guarantee.' },
    ],
    faqs: [
      { q: 'How is an office interior design project priced?', a: 'After a free site survey you receive an itemised proposal by area and by trade: design and 3D, partitions and ceilings, joinery, electrical and data, finishes and furniture. The total is fixed before the build starts and the scope can be phased.' },
      { q: 'Do you design to our brand guidelines?', a: 'Yes. Send us the guidelines and the concept uses your palette, materials and signage rules in the reception, meeting rooms and graphics, with 3D visuals for sign-off before anything is made.' },
      { q: 'Can you work in a free-zone building?', a: 'Yes. Free zones have their own approval route and fit-out rules, and we handle those submissions in the same way as Dubai Municipality or Trakhees projects.' },
      { q: 'How long does an office fit-out take?', a: 'It depends on the size of the unit, the scope and the approval route, so we give a project-specific timeline with the proposal rather than a generic figure. Submitting approvals early is the main way we keep it short.' },
    ],
    areas: ['business-bay', 'downtown-dubai', 'jlt', 'silicon-oasis'],
  },
];
