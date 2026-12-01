// The demo: a complete fictional Kerb & Kern, run entirely in the browser by
// the engine's Demo Engine (`npm run dev:demo`, `npm run build:demo`). It
// makes no Supabase or Resend request and is never indexed. Everything here
// is invented: the business, its contact details (a reserved .example domain
// and an Ofcom drama-range Liverpool number) and the requests. The projects
// are EXAMPLES of how the business presents its work, illustrated with real
// stock photographs (Pexels, PHOTOS.md): they describe only what each
// photograph shows — no client, address, date or outcome is claimed. No
// prices are set: a starting price is the owner's to choose (CUSTOMIZE.md).
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});
const EXAMPLE = 'An example of how a job is presented here, illustrated with a stock photograph (credited in the starter). The notes describe what the photograph shows and how this kind of work is usually done.';

export const demo: DemoOptions = {
  niche,
  storageKey: 'kerb-and-kern-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Signs & branding · Liverpool',
    'home.intro': 'Shopfronts, illuminated signs, window graphics, vans and wayfinding across Liverpool and the Wirral — drawn to your building, proofed before anything is made, and fitted.',
    'about.intro': 'Kerb & Kern designs, makes and fits signs for shops, cafés, offices and vans across Liverpool and the Wirral — and the logos and artwork behind them.',
    'areas.intro': 'Most of our signs go up in Liverpool, from the city centre to Woolton and Crosby, and across the water in Birkenhead. Somewhere not listed, or a van that travels? Ask anyway — we will tell you straight away whether we can help.',
    'footer.note': 'Signs, lettering and graphics for Liverpool — drawn, proofed, made and fitted.',
    'seo.description': 'Kerb & Kern makes signs in Liverpool: shopfront and illuminated signs, window and vehicle graphics, interior and wayfinding signs, branding and sign artwork — drawn on your building and proofed first.',
  },
  business: {
    name: 'Kerb & Kern',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'hello@kerb-and-kern.example',
    phone: '0151 496 0418',
  },
  prices: {
    'shopfront-signs': { startingPriceMinor: null },
    'illuminated-signs': { startingPriceMinor: null },
    'window-graphics': { startingPriceMinor: null },
    'vehicle-graphics': { startingPriceMinor: null },
    'interior-wayfinding': { startingPriceMinor: null },
    'branding-artwork': { startingPriceMinor: null },
    'boards-banners': { startingPriceMinor: null },
  },
  areas: [
    { name: 'City centre', postcodePrefixes: ['L1'] },
    { name: 'Georgian Quarter', postcodePrefixes: ['L8'] },
    { name: 'Wavertree', postcodePrefixes: ['L15'] },
    { name: 'Lark Lane and Aigburth', postcodePrefixes: ['L17'] },
    { name: 'Allerton Road', postcodePrefixes: ['L18'] },
    { name: 'West Derby', postcodePrefixes: ['L12'] },
    { name: 'Woolton', postcodePrefixes: ['L25'] },
    { name: 'Crosby', postcodePrefixes: ['L23'] },
    { name: 'Birkenhead and Oxton', postcodePrefixes: ['CH41', 'CH43'] },
  ],
  projects: [
    {
      slug: 'frosted-film-along-a-meeting-room',
      title: 'Frosted film along a meeting room',
      summary: 'Example: a glass wall patterned with frosted hexagons in front of a meeting room.',
      story: `${EXAMPLE}\n\nPatterned film on a glass wall does two jobs at once: it gives the people inside some privacy, and it makes the glass visible to people walking past. The photograph shows a meeting room with orange chairs, seen past a glass wall patterned with frosted hexagons.`,
      services: ['window-graphics'],
      featured: true,
      images: [photo('meeting-film')],
    },
    {
      slug: 'a-bonnet-wrapped-in-white',
      title: 'A bonnet wrapped in white',
      summary: 'Example: a sheet of white vinyl drawn across a dark car bonnet.',
      story: `${EXAMPLE}\n\nA wrap starts with a clean, dry panel and a sheet of film larger than it, laid on and worked out from the middle, then trimmed at the edges. The photograph shows a gloved hand drawing white vinyl across a dark bonnet in a workshop.`,
      services: ['vehicle-graphics'],
      featured: true,
      images: [photo('wrap-white')],
    },
    {
      slug: 'a-red-arrow-on-a-pale-wall',
      title: 'A red arrow on a pale wall',
      summary: 'Example: a red disc with a white arrow, below a dark band on a wall.',
      story: `${EXAMPLE}\n\nWayfinding works when a sign stands exactly where somebody has to choose a way, and says only that. The photograph shows a red disc with a white arrow pointing down and to the right, mounted below a dark band on a pale wall.`,
      services: ['interior-wayfinding'],
      featured: true,
      images: [photo('red-arrow')],
    },
    {
      slug: 'pictograms-at-a-corner',
      title: 'Pictograms at a corner',
      summary: 'Example: black-and-white pictogram panels and an orange arrow on a white wall.',
      story: `${EXAMPLE}\n\nPictograms read faster than words and in any language; a family of panels in one style tells visitors they belong to one building. The photograph shows black-and-white panels for toilets and a lift beside an orange arrow on a white wall.`,
      services: ['interior-wayfinding'],
      images: [photo('pictograms')],
    },
    {
      slug: 'a-neon-style-peace-sign',
      title: 'A neon-style peace sign',
      summary: 'Example: a pink LED neon-style hand glowing on a tiled wall.',
      story: `${EXAMPLE}\n\nLED neon-style tube is bent to a drawing and fixed to the wall on small clips; it runs cool and is connected by a qualified electrician. The photograph shows a pink neon-style hand making a peace sign on a pale tiled wall.`,
      services: ['illuminated-signs'],
      images: [photo('neon-peace')],
    },
    {
      slug: 'choosing-the-colours',
      title: 'Choosing the colours',
      summary: 'Example: a fan of colour swatches held over fabric samples.',
      story: `${EXAMPLE}\n\nColours for a sign are chosen against the real materials — the paint, the vinyl, the brick it will hang on — not only on a screen. The photograph shows a hand fanning out a deck of colour swatches over woven fabric samples.`,
      services: ['branding-artwork'],
      images: [photo('swatches')],
    },
  ],
  leads: [
    { name: 'Orla Kavanagh', service: 'shopfront-signs', ageHours: 4, status: 'new', area: 'Lark Lane and Aigburth', seen: false, note: 'New deli opening; asked about a halo-lit fascia and whether it needs consent.' },
    { name: 'Desmond Achebe', service: 'vehicle-graphics', ageHours: 28, status: 'contacted', area: 'Wavertree' },
    { name: 'Freya Lindholm', service: 'window-graphics', ageHours: 70, status: 'quote_sent', estimatedValueMinor: 62000, area: 'Georgian Quarter' },
    { name: 'Tomasz Wierzbicki', service: 'interior-wayfinding', ageHours: 160, status: 'won', estimatedValueMinor: 385000, area: 'City centre' },
  ],
  owner: { email: 'owner@kerb-and-kern.example', password: 'kerb-demo' },
};

export default demo;
