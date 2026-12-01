// Kerb & Kern's services and the questions the request form asks for each —
// what a sign company needs before it can reply and arrange a survey
// (DESIGN.md, "The business"): what kind of sign or graphic, the premises or
// the vehicle, rough sizes (always optional), the artwork (a logo with files,
// a logo without them, or none yet), whether it lights up, what the visitor
// knows about the council's consent and the landlord's permission, and the
// timing. Where: an AREA and, optionally, a postcode DISTRICT only — never a
// street address before the business replies. Never asked: vehicle
// registration numbers, keys or alarm details, payment details.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning. The sign_parts and lighting option ids
// are the Shopfront Proof's (src/site/mockup.ts).
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

export const niche = defineServiceNiche({
  id: 'signage-branding',
  label: 'Signage & Branding Company',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  questions: {
    // ---- The sign ----------------------------------------------------------
    sign_parts: {
      kind: 'multiSelect',
      label: 'What should the shopfront have?',
      help: 'Choose all that apply — or “Not sure yet” and we will suggest what suits the building.',
      required: true,
      options: options(
        ['fascia', 'A fascia sign — a board above the window'],
        ['letters', 'Individual built-up letters'],
        ['projecting', 'A projecting or hanging sign'],
        ['window', 'Lettering or graphics on the window'],
        ['door', 'Door vinyl — the name, opening hours'],
        ['aboard', 'An A-board for the pavement'],
        ['plaque', 'A wall plaque or a small panel'],
        ['unsure', 'Not sure yet — advise us'],
      ),
    },
    lighting: {
      kind: 'select',
      label: 'Should it light up?',
      help: 'Many illuminated signs need advertisement consent from the council, and the electrical connection is always made by a qualified electrician.',
      required: true,
      options: options(
        ['none', 'No — unlit'],
        ['external', 'Lit from outside — a trough light or spotlights'],
        ['halo', 'Letters lit from behind (halo)'],
        ['lightbox', 'A lightbox, lit from inside'],
        ['unsure', 'Not sure yet'],
      ),
    },
    lit_type: {
      kind: 'select',
      label: 'What kind of illuminated sign?',
      required: true,
      options: options(
        ['lightbox', 'A lightbox, lit from inside'],
        ['halo', 'Built-up letters lit from behind (halo)'],
        ['face', 'Letters lit through their faces'],
        ['neon', 'LED neon-style lettering or a shape'],
        ['external', 'A sign lit from outside — a trough or spotlights'],
        ['unsure', 'Not sure yet — advise us'],
      ),
    },
    lit_where: {
      kind: 'select',
      label: 'Where will it go?',
      required: true,
      options: options(['outside', 'Outside, on the front of the building'], ['window', 'Inside, facing out through a window'], ['inside', 'Inside — a wall, a bar, a reception'], ['unsure', 'Not sure yet']),
    },
    read_from: {
      kind: 'select',
      label: 'Where should it be read from?',
      help: 'It decides the size of the letters more than anything else.',
      options: options(['close', 'Close up — the pavement outside'], ['across', 'From across the street'], ['traffic', 'From passing traffic'], ['inside', 'Inside the building'], ['unsure', 'Not sure']),
    },
    window_work: {
      kind: 'multiSelect',
      label: 'What is the glass for?',
      required: true,
      options: options(
        ['lettering', 'Lettering — the name, what you do'],
        ['hours', 'Opening hours on the door'],
        ['frosting', 'Frosting for privacy'],
        ['manifestation', 'Markings on glass doors and screens, so people see the glass'],
        ['printed', 'Printed graphics — a full window or a display'],
        ['one-way', 'One-way vision film (see out, not in)'],
        ['unsure', 'Not sure yet — advise us'],
      ),
    },
    panes: {
      kind: 'select',
      label: 'How much glass?',
      required: true,
      options: options(['one', 'One window or a door'], ['few', 'Two to four panes'], ['frontage', 'A whole shopfront'], ['floor', 'An office floor, or several partitions']),
    },
    glass_side: {
      kind: 'select',
      label: 'On the inside of the glass, or the outside?',
      help: 'Inside usually lasts longer; some graphics read better outside. We can advise.',
      options: options(['inside', 'Inside'], ['outside', 'Outside'], ['unsure', 'Not sure']),
    },
    vehicle_type: {
      kind: 'select',
      label: 'What kind of vehicle?',
      required: true,
      options: options(['car', 'A car'], ['small-van', 'A small van'], ['van', 'A medium or large panel van'], ['luton', 'A Luton or box van'], ['truck', 'A lorry or a trailer'], ['mixed', 'A mix of vehicles']),
    },
    vehicle_count: {
      kind: 'select',
      label: 'How many vehicles?',
      required: true,
      options: options(['one', 'One'], ['few', 'Two to five'], ['fleet', 'Six to twenty'], ['large', 'More than twenty']),
    },
    coverage: {
      kind: 'select',
      label: 'How much of the vehicle?',
      required: true,
      options: options(['lettering', 'Lettering and a logo'], ['part', 'A part wrap — some panels'], ['full', 'A full wrap — a colour change'], ['unsure', 'Not sure yet']),
    },
    interior_work: {
      kind: 'multiSelect',
      label: 'What does the building need?',
      required: true,
      options: options(
        ['reception', 'A reception or feature wall — your name and logo'],
        ['wayfinding', 'Directions and wayfinding'],
        ['rooms', 'Door and room signs'],
        ['safety', 'Safety and fire-exit signs'],
        ['walls', 'Wall graphics or a mural'],
        ['glass', 'Glass markings and frosting'],
        ['unsure', 'Not sure yet — advise us'],
      ),
    },
    building_type: {
      kind: 'select',
      label: 'What kind of building?',
      required: true,
      options: options(['office', 'Offices'], ['education', 'A school, college or university building'], ['health', 'A clinic or a surgery'], ['hospitality', 'A hotel, restaurant or venue'], ['retail', 'A shop or a showroom'], ['industrial', 'A warehouse or an industrial unit'], ['other', 'Something else']),
    },
    scale: {
      kind: 'select',
      label: 'How much of it?',
      required: true,
      options: options(['one', 'A single sign or a wall'], ['floor', 'One floor'], ['building', 'A whole building'], ['sites', 'Several sites']),
    },
    accessible: {
      kind: 'select',
      label: 'Should any signs be tactile, or carry Braille?',
      help: 'Tell us what your access audit or brief asks for, and we work to it.',
      options: options(['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']),
    },
    brand_need: {
      kind: 'multiSelect',
      label: 'What do you need?',
      required: true,
      options: options(
        ['logo', 'A new logo'],
        ['refresh', 'A refresh of the logo we have'],
        ['artwork', 'Sign artwork from our existing logo'],
        ['colours', 'Colours and typefaces'],
        ['guide', 'A short guide for using it on signs and vehicles'],
      ),
    },
    brand_uses: {
      kind: 'multiSelect',
      label: 'Where will it be used?',
      options: options(['shopfront', 'The shopfront'], ['vehicles', 'Vehicles'], ['windows', 'Windows'], ['interior', 'Inside the building'], ['print', 'Print and online']),
    },
    brand_stage: {
      kind: 'select',
      label: 'Where are you up to?',
      required: true,
      options: options(['new', 'A new business, not open yet'], ['open', 'Open, with a look we want to change'], ['rename', 'A new name, or a rebrand'], ['unsure', 'Not sure yet']),
    },
    custom_type: {
      kind: 'select',
      label: 'What is it?',
      required: true,
      options: options(
        ['hoarding', 'A hoarding around a building site'],
        ['banner', 'Banners, outdoor or indoor'],
        ['boards', 'A-boards or pavement signs'],
        ['plaque', 'A plaque or a single panel'],
        ['event', 'Exhibition or event graphics'],
        ['other', 'Something else — tell us in the notes'],
      ),
    },
    custom_where: {
      kind: 'select',
      label: 'Indoors or outdoors?',
      options: options(['outside', 'Outdoors'], ['inside', 'Indoors'], ['both', 'Some of each']),
    },
    custom_quantity: {
      kind: 'number',
      label: 'How many?',
      help: 'Roughly is fine.',
      unit: 'count',
      integer: true,
      min: 1,
      max: 500,
    },
    // ---- The place ---------------------------------------------------------
    premises: {
      kind: 'select',
      label: 'What kind of premises?',
      required: true,
      options: options(['shop', 'A shop'], ['food', 'A café, restaurant or bar'], ['salon', 'A salon, studio or clinic'], ['office', 'An office'], ['unit', 'A workshop, unit or warehouse'], ['other', 'Something else']),
    },
    building: {
      kind: 'select',
      label: 'Is the building listed, or in a conservation area?',
      help: 'If it is, the council’s consent is more likely to be needed, and the sign should suit the building.',
      options: options(['listed', 'Listed'], ['conservation', 'In a conservation area'], ['no', 'Neither'], ['unsure', 'Not sure']),
    },
    council: {
      kind: 'select',
      label: 'Have you looked into the council’s consent?',
      help: 'Not every sign needs advertisement consent. We can tell you what usually applies and prepare the drawings for an application.',
      options: options(['not-yet', 'Not yet'], ['checked', 'Yes — we know what is needed'], ['have', 'We already have consent'], ['unsure', 'I don’t know what is needed']),
    },
    landlord: {
      kind: 'select',
      label: 'Do you own the premises, or rent them?',
      help: 'Leases often say what may go on the front: worth asking the landlord early.',
      options: options(['own', 'We own them'], ['rent-agreed', 'We rent — the landlord has agreed'], ['rent-ask', 'We rent — we still need to ask'], ['unsure', 'Not sure']),
    },
    existing: {
      kind: 'select',
      label: 'Is there a sign there now?',
      options: options(['none', 'No'], ['remove', 'Yes — to be taken down'], ['reuse', 'Yes — reuse its frame or board'], ['unsure', 'Not sure']),
    },
    sizes: {
      kind: 'text',
      label: 'Rough sizes, if you know them',
      help: 'For example “the fascia is about 4.5 m by 60 cm”. Optional — everything is measured before anything is made.',
      maxLength: 160,
    },
    power: {
      kind: 'select',
      label: 'Is there a power supply near where it will go?',
      help: 'The connection is made by a qualified electrician — ours or yours.',
      options: options(['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']),
    },
    paint: {
      kind: 'select',
      label: 'The paintwork',
      help: 'Film follows the surface: dents and repairs show through it.',
      options: options(['good', 'The original paint, in good condition'], ['marks', 'Some scratches, dents or repairs'], ['unsure', 'Not sure']),
    },
    old_graphics: {
      kind: 'yesNo',
      label: 'Are there old graphics to take off first?',
    },
    leased: {
      kind: 'select',
      label: 'Is the vehicle leased or on finance?',
      help: 'Many agreements set rules for graphics and their removal — worth checking before you order.',
      options: options(['no', 'No'], ['agreed', 'Yes — graphics are allowed'], ['check', 'Yes — we still need to check'], ['unsure', 'Not sure']),
    },
    // ---- Artwork and timing --------------------------------------------------
    artwork: {
      kind: 'select',
      label: 'Your logo and artwork',
      required: true,
      options: options(
        ['ready', 'We have a logo and its files (vector, PDF)'],
        ['logo-only', 'We have a logo, but not the original files'],
        ['need', 'We need a logo, or a refresh'],
        ['wording', 'No logo — just our name, well lettered'],
        ['unsure', 'Not sure'],
      ),
    },
    timing: {
      kind: 'select',
      label: 'When do you need it?',
      required: true,
      options: options(['date', 'For an opening or a fixed date'], ['month', 'Within a month or so'], ['months', 'In the next two or three months'], ['none', 'No fixed date — planning ahead']),
    },
    target_date: {
      kind: 'date',
      label: 'A date you are working towards, if there is one',
      help: 'A target, not a booking. A sign that needs the council’s consent can take several weeks longer.',
      maxDaysAhead: 540,
    },
  },
  services: [
    {
      slug: 'shopfront-signs',
      name: 'Shopfront signs',
      summary: 'Fascias, built-up letters, projecting signs and plaques — drawn to the building, made and fitted.',
      description:
        'The sign above the door is the first thing a passer-by reads. We measure the front, draw the sign on a photograph of your building, and make it from what suits the street: a painted or printed fascia panel, individual letters standing off the wall, a projecting sign that catches people walking along.\n\nIf it should light up, we say which kinds usually need the council’s advertisement consent and prepare the drawings for the application.\n\n- A visit to measure and photograph the front\n- A drawn visual and a proof before anything is made\n- Fascias, built-up letters, projecting signs and plaques\n- Lit or unlit, to suit the building and the hours\n- Removal of the old sign, and fitting',
      priceNote: 'Quoted after a visit to measure',
      questions: ['sign_parts', 'lighting', 'read_from', 'premises', 'building', 'council', 'landlord', 'existing', 'sizes', 'artwork', 'timing', 'target_date'],
    },
    {
      slug: 'illuminated-signs',
      name: 'Illuminated signs',
      summary: 'Lightboxes, halo-lit letters and LED neon-style signs — outside, in a window or behind a bar.',
      description:
        'Light changes a sign after dark: a lightbox glows evenly, letters lit from behind throw a halo onto the wall, LED neon-style tube draws a line of colour. We help you choose the kind that suits the building and the street, and the hours you are open.\n\nMany illuminated signs need advertisement consent from the council, and every one is connected by a qualified electrician. We tell you what usually applies before you decide.\n\n- Lightboxes and lit tray signs\n- Halo-lit and face-lit letters\n- LED neon-style lettering and shapes\n- Trough lights and spotlights for an existing sign\n- Drawings for an advertisement consent application',
      priceNote: 'Quoted after a visit to measure',
      questions: ['lit_type', 'lit_where', 'read_from', 'premises', 'power', 'building', 'council', 'landlord', 'sizes', 'artwork', 'timing', 'target_date'],
    },
    {
      slug: 'window-graphics',
      name: 'Window graphics',
      summary: 'Lettering, opening hours, frosting and glass markings — cut and printed vinyl, fitted on site.',
      description:
        'Glass is the cheapest sign a shop has, and the easiest to change. Cut-vinyl lettering for your name and what you do, opening hours on the door, frosting where people need privacy, printed graphics across a whole window, and markings on glass doors and screens so nobody walks into them.\n\n- Cut-vinyl lettering and logos\n- Opening hours and door vinyl\n- Frosting and patterned film\n- Printed and one-way vision graphics\n- Markings on glass doors and screens',
      priceNote: 'Quoted from your answers, or after a visit',
      questions: ['window_work', 'panes', 'glass_side', 'premises', 'landlord', 'sizes', 'artwork', 'timing', 'target_date'],
    },
    {
      slug: 'vehicle-graphics',
      name: 'Vehicle graphics',
      summary: 'Lettering, part wraps and full wraps for a van, a car or a fleet — every panel measured first.',
      description:
        'A van is a sign that drives round the city. We design to the vehicle, not to a flat drawing: doors, handles, panel lines and windows all decide where the lettering sits. Lettering and a logo, a part wrap over some panels, or a full wrap that changes the colour.\n\nTell us about the paintwork and any lease: film follows the surface, and many lease agreements have rules about graphics and taking them off.\n\n- Lettering and logos\n- Part and full wraps\n- Fleet graphics, kept consistent\n- Removal of old graphics\n- Artwork drawn to the vehicle’s own panels',
      priceNote: 'Quoted for the vehicle and the coverage',
      questions: ['vehicle_type', 'vehicle_count', 'coverage', 'paint', 'old_graphics', 'leased', 'artwork', 'timing', 'target_date'],
    },
    {
      slug: 'interior-wayfinding',
      name: 'Interior and wayfinding signs',
      summary: 'Reception walls, directions, door and room signs — one family of signs from the front door in.',
      description:
        'Inside a building, signs do two jobs: they say whose place it is, and they help people find their way. A reception wall with your name in built-up letters; directions at every decision point; door and room signs that match; the safety signs you need, in the same family.\n\nIf signs need tactile lettering or Braille, tell us what your access audit or brief asks for and we work to it.\n\n- Reception and feature walls\n- Directional and wayfinding signs\n- Door and room signs\n- Safety and fire-exit signs\n- Wall graphics and glass markings',
      priceNote: 'Quoted after a walk-round',
      questions: ['interior_work', 'building_type', 'scale', 'accessible', 'sizes', 'artwork', 'timing', 'target_date'],
    },
    {
      slug: 'branding-artwork',
      name: 'Branding and sign artwork',
      summary: 'A logo, a refresh, or artwork that works at the size of a fascia and the side of a van.',
      description:
        'A logo that looks right on a business card can fall apart at three metres wide or on a curved van door. We design new logos and refresh existing ones with signs in mind, and turn the logo you have into clean artwork for signs, windows and vehicles.\n\n- New logos and refreshes\n- Sign artwork from an existing logo\n- Colours and typefaces\n- A short guide for signs and vehicles',
      priceNote: 'Quoted from your brief',
      questions: ['brand_need', 'brand_uses', 'brand_stage', 'timing', 'target_date'],
    },
    {
      slug: 'boards-banners',
      name: 'Hoardings, banners and one-offs',
      summary: 'Site hoardings, banners, A-boards, plaques and the custom job that fits no list.',
      description:
        'Everything that is a sign but not a shopfront: printed hoardings around a building site, banners for a launch or a season, A-boards for the pavement, a plaque for a door, graphics for a stand. And the one-off nobody else will quote for — tell us what it is.\n\nA hoarding or an A-board on the pavement may need a licence from the council; we will tell you when that is likely.\n\n- Printed site hoardings\n- Outdoor and indoor banners\n- A-boards and pavement signs\n- Plaques and single panels\n- Exhibition and event graphics',
      priceNote: 'Quoted from your answers',
      questions: ['custom_type', 'custom_where', 'custom_quantity', 'sizes', 'artwork', 'timing', 'target_date'],
    },
  ],
});

export default niche;
