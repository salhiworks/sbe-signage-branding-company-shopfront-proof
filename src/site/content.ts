// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any sign company:
// no business name, no town, no claim (the demo's Kerb & Kern and Liverpool
// words are in demo.ts). Bounded on purpose: the owner changes content, never
// the layout. Field ids are permanent — rename a label, never an id.
// See CUSTOMIZE.md for what each section controls.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

const note = (id: string, label: string, text: string) => ({ id: `mockup.note.${id}`, type: 'longText' as const, label, default: text, maxLength: 280, help: 'Shown under the Shopfront Proof when a visitor chooses this.' });

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, light enough to read on black, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Signs · lettering · vehicle graphics', maxLength: 44, required: true, help: 'Shown under your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Signs & branding', maxLength: 60, help: 'For example what you do and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Signs people *read from* across the road.', maxLength: 70, required: true, help: 'Set in fitted lines, like letters spaced to a fascia. Put a word or two between *asterisks* to set them tall, in gold.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Shopfronts, illuminated signs, window graphics, vehicle graphics and wayfinding — drawn to your building, proofed before anything is made, and fitted.', maxLength: 300 },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Ask for a sign quote', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'Try it on a shopfront', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#shopfront-proof', allow: ['path', 'anchor'] },
        { id: 'home.heroImage', type: 'image', label: 'Main photo (when the Shopfront Proof is off)', default: null, aspect: '3:2, landscape', help: 'Shown beside the headline only if you switch the Shopfront Proof off: your own workshop, a sign you made, a van you lettered.' },
      ],
    },
    {
      id: 'mockup',
      label: 'The Shopfront Proof',
      description: 'The photographed shopfront on the home page where visitors try signs. The photograph and the drawing are fixed (the sign is drawn to that photograph); the words are yours. Keep the sample shop name fictional.',
      fields: [
        { id: 'mockup.show', type: 'toggle', label: 'Show the Shopfront Proof', default: true },
        { id: 'mockup.title', type: 'text', label: 'Title', default: 'Try a sign on a shopfront', maxLength: 60 },
        { id: 'mockup.intro', type: 'longText', label: 'Introduction', default: 'Choose a fascia, light it, dress the glass and type your own words. When it looks like your street, send it to us — the request opens with your choices filled in.', maxLength: 300 },
        { id: 'mockup.wording', type: 'text', label: 'Sample shop name', default: 'Fennel & Fig', maxLength: 22, required: true, help: 'A made-up name shown on the sign until a visitor types their own. Never a real business.' },
        { id: 'mockup.secondLine', type: 'text', label: 'Sample second line', default: 'Grocer · Deli · Coffee', maxLength: 32, help: 'On the window graphics.' },
        { id: 'mockup.disclaimer', type: 'text', label: 'Small print under the photograph', default: 'A sketch on a stock photograph, to compare ideas — not a design, a proof or a size.', maxLength: 140 },
        { id: 'mockup.litNote', type: 'text', label: 'Note for lit signs', default: 'Lit signs often need the council’s advertisement consent; a qualified electrician makes the connection.', maxLength: 160 },
        note('painted', 'Painted panel', 'A flat panel — aluminium composite or timber — with your lettering painted, cut or printed on it. The simplest fascia, and easy to light later.'),
        note('trough', 'Panel, trough-lit', 'The same panel, washed with light from a slim trough above it. A good way to light a traditional front without changing the sign.'),
        note('halo', 'Built-up letters, halo-lit', 'Letters made one by one and fixed a little off the wall. At night, lights behind them throw a soft halo onto the fascia.'),
        note('lightbox', 'Lightbox', 'A shallow box whose face glows from inside, with your lettering on it. Bright, even and readable from a distance.'),
        note('frost', 'Frosted band', 'A band of frosted film across the glass at eye level: privacy for the people inside, and a line of lettering for the people outside.'),
        note('lettering', 'Cut lettering', 'Your words in cut vinyl, straight on the glass — the oldest trick on the high street, and still the cheapest sign a shop has.'),
        note('none', 'Clear glass', 'Nothing in the way of the window display.'),
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'Seven kinds of sign', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'From a name in gold leaf above a door to the wayfinding of a whole building — each made for the place it hangs.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'How it works: title', default: 'From a request to a sign on the wall', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How it works: steps',
          itemLabel: 'Step',
          maxItems: 6,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 40, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 260 },
          ],
          default: [
            { title: 'Your request', body: 'What kind of sign, where it goes, the artwork you have. A few minutes, and it commits you to nothing.' },
            { title: 'We measure', body: 'A visit to measure and photograph the front, the van or the walls — or your own photos and sizes, for something simple.' },
            { title: 'A visual and a quotation', body: 'The sign drawn on a photograph of your place, with a written quotation: materials, lighting, fitting.' },
            { title: 'Consent, if it is needed', body: 'If the sign needs the council’s consent, we prepare the drawings; nothing is made until it is granted.' },
            { title: 'The proof', body: 'Final artwork at size, to sign off. Nothing is cut or printed before you approve it.' },
            { title: 'Made and fitted', body: 'Made in the workshop and fitted by trained people with the right access equipment.' },
          ],
        },
        { id: 'smallprint.title', type: 'text', label: 'The small print: title', default: 'The small print, in large print.', maxLength: 60 },
        {
          id: 'smallprint.items',
          type: 'list',
          label: 'The small print',
          itemLabel: 'Note',
          maxItems: 6,
          help: 'Honest notes about consent and safety, in general terms. Check them against your own practice and area.',
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'The council’s consent', body: 'Many illuminated signs, and some large or high ones, need advertisement consent from the council before they go up. We tell you when a sign is likely to need it and prepare the drawings for the application.' },
            { title: 'Listed buildings and conservation areas', body: 'A sign on a listed building usually needs listed building consent as well, and conservation areas often have their own guidance. Tell us early: it shapes the design.' },
            { title: 'The landlord’s permission', body: 'If you rent, your lease probably says what may go on the front. Ask your landlord before you order.' },
            { title: 'Working at height', body: 'Signs above head height are fitted by trained people with the right access equipment — never from a stepladder on a busy pavement.' },
            { title: 'The electrical connection', body: 'Every illuminated sign is connected by a qualified electrician, and can be switched or timed as you need.' },
            { title: 'Leased vehicles', body: 'Many lease and finance agreements set rules for graphics and for taking them off. Check yours before you order a wrap.' },
          ],
        },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Sample work', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Glass, vinyl, light and letters — the kinds of work a sign company does.', maxLength: 300 },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'What’s going on your wall?', maxLength: 50 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not an order. It starts the conversation; you decide once you have the visual and the quotation.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Sign makers who letter for the street, not the screen.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We design, make and fit signs for shops, offices, vans and the buildings in between — and the logos and artwork behind them.', maxLength: 400 },
        {
          id: 'about.body',
          type: 'longText',
          label: 'Text',
          default:
            'A sign is read in passing: from a pavement, across a road, through a windscreen. So we start where it will be read — measuring the front, photographing it, drawing the sign onto that photograph — and only then talk about materials, light and price.\n\nEverything is proofed before it is made. You sign off the artwork at size, and the people who fit the sign are the ones who planned how it fixes to your wall.',
          maxLength: 2000,
        },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:3', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Drawn on your building', body: 'Every sign is shown on a photograph of the place it will hang before you decide.' },
            { title: 'Proofed before it is made', body: 'Nothing is cut, printed or lit until you have signed off the artwork at size.' },
            { title: 'Honest about consent', body: 'We tell you when a sign is likely to need the council’s consent — before you have paid for it.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we fit', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'These are the areas where most of our signs go up. Somewhere not listed, or a van that travels? Ask anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a quotation is the request form. For anything else — artwork files, a date that has moved — call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 8 am to 5 pm”. Leave empty to hide it.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as ordering?', answer: 'No. The form asks for a quotation. Nothing is made or booked until you have the visual and the written quotation and have accepted them.' },
            { question: 'Do I need permission for a new sign?', answer: 'Sometimes. Many illuminated signs, and some large or high ones, need advertisement consent from the council; listed buildings usually need listed building consent too; and if you rent, your landlord may need to agree. We tell you what is likely to apply before you decide.' },
            { question: 'We don’t have a logo. Can you help?', answer: 'Yes — choose “Branding and sign artwork”, or tell us in the request. A logo that works on a sign is a slightly different job from one that works on a business card, and we design for both.' },
            { question: 'Can I send you photos and sizes instead of a visit?', answer: 'For window lettering or a simple panel, often yes: a straight-on photo and rough sizes are a good start. Anything fixed above head height, or lit, is measured on site before it is made.' },
            { question: 'Our van is leased. Can it be wrapped?', answer: 'Often, but check the agreement first: many leases set rules for graphics and for taking them off at the end.' },
            { question: 'Why don’t you ask for my full address?', answer: 'We do not need it to reply. The area and the first half of the postcode are enough to start; the full address comes later, if you go ahead.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the area (and the postcode district, if you give it), your answers about the sign and any notes — including the choices you made on the shopfront visual, if you started there. We use them only to reply to you and to prepare a quotation.\n\nWe do not ask for your full address, vehicle registration numbers, key or alarm details, or payment details — please do not put them in the notes. Artwork files can be sent by email once we reply.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nWe keep requests for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Signs, lettering and graphics — drawn, proofed, made and fitted.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Shopfront signs, illuminated signs, window graphics, vehicle graphics, interior and wayfinding signs, branding and sign artwork — drawn, proofed, made and fitted.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
