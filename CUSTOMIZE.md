# Making Kerb & Kern yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
colours a design can carry, the bundled photographs and the Shopfront Proof's
drawing.

## In the dashboard (`/admin/`)

**Settings** — the business's name (it is the gold wordmark, the page titles,
the footer and the name fitted across the bottom of every page), phone,
email, address, messaging link, the website's address, **Region and
currency** (language, time zone, currency — prices show only once a currency
is chosen), **Service areas** (name + postcode beginnings: they become the
street-name plates), taking online requests on or off, the urgent notice,
**Email** (the sender name and address request emails come from — a separate
setting: change the sender name too when you rename the business). The
default words of the website name no business and no town: read every section
of **Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the request form's
questions. In a description, lines that start with `- ` become the
**Included** list on the service page; blank lines separate paragraphs. Until
you upload a photo for **Shopfront signs**, its picture is a sketch on the
Shopfront Proof's photograph.

**Projects** — the portfolio: title, place (a neighbourhood, never a street
address), month, services, summary, story and photos. Give a pair of photos
the roles **Before** and **After** with the same pair number and the project
page shows a before-and-after comparison. Only published projects are public.
Photograph your own signs **with the client's agreement** — a sign carries
their name and their brand.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; light enough to read on black — otherwise the name is set as the gold wordmark), accent colour (Vinyl blue, Signal red, Racing green, Oxblood, Gloss black — every one keeps text readable), the short descriptor under the name |
| Home page — top | the line above the headline, the headline (set in fitted lines; put a word or two between `*asterisks*` to set them tall, condensed and gold), the introduction, the button, the second link (by default it jumps to the Shopfront Proof), and a main photo used **only when the Shopfront Proof is switched off** |
| The Shopfront Proof | show it or not; its title and introduction; the **sample shop name** shown on the sign until a visitor types their own (keep it fictional — never a real business) and the sample second line on the glass; the small print under the photograph; the note shown for lit signs (consent and the electrician); and your note for each choice (painted panel, trough-lit panel, halo-lit letters, lightbox, frosted band, cut lettering, clear glass). The photograph and the drawing are code (below) |
| Home page — sections | the services' title and introduction, the steps of “From a request to a sign on the wall”, **“The small print, in large print”** (up to six notes — keep them true for your area and your practice), the sample work's title and introduction, the closing call to action |
| About page | title, introduction, text, photo, up to four principles |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and Request a quote |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number…), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish. Published words show at once; the pages search
engines read change at the next build (README, “Publishing”).

**The small print on service pages.** Each service page shows the notes that
concern it, by their position in the list: 1 the council's consent, 2 listed
buildings and conservation areas, 3 the landlord's permission, 4 working at
height, 5 the electrical connection, 6 leased vehicles (`NOTES_FOR` in
`src/pages/Pages.tsx`). Edit the words freely; if you reorder the notes,
change `NOTES_FOR` too.

## Selling outside the UK

The demo business is in Liverpool, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and the
  language every page declares (`<html lang>`, written into the pages at the
  next build). *Currency* — choose it before entering prices: it cannot change
  once amounts are recorded. *Time zone* — request times and the dates
  visitors may choose follow it (a new installation starts on UTC).
  *Measurements* — metric or imperial.
- **Postcode districts.** The form asks for an area and, optionally, the
  first half of a UK postcode (“L17”), and offers to shorten a full postcode
  to its district. Elsewhere, relabel “Postcode district” in
  `src/quote/QuoteForm.tsx` (the offer only recognises UK postcodes and stays
  silent otherwise).
- **Consent.** The default notes describe England and Wales in general terms
  (the council's advertisement consent; listed building consent). Scotland and
  Northern Ireland have their own regulations: rewrite the small print, the
  lighting help and the FAQ for your area.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…)
  and the page furniture are English in `src/quote/QuoteForm.tsx` and
  `src/components`; change them there for another language.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 contrast as text on primer (`#f3f2ee`) and concrete (`#e7e5df`), and with white text on it — check before adding one |
| The Shopfront Proof's choices (fascias, glass, colours, lettering styles) | `src/site/mockup.ts` and the drawing in `src/components/ShopfrontProof.tsx` + `src/styles/index.css` | A fascia's `part` and `lighting` must be option ids of `sign_parts` and `lighting` in `niche.ts`; a new note needs its field in `content.ts` |
| The Shopfront Proof's photograph | `photos.json` (`storefront`) | **Every position is drawn to that photograph** (percentages of its frame in `index.css`): a new one must be a straight-on, unlettered shopfront, and every position re-measured |
| Which steps of the form a question appears on | `src/quote/QuoteForm.tsx` → `SIGN_KEYS` (“The sign”), `PLACE_KEYS` (“The place”); every other question is on “Artwork and timing” | — |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for; after changing the type, run `scripts/measure-fonts.mjs` |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers, invented shop names |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the service pages and the About, Contact, Areas and
Request pages until the owner uploads photos in the dashboard — the
dashboard's photos always win. Projects never use bundled photos on a live
website.

To change the bundled set itself: put your masters (at least 2000 px wide)
in a folder **outside** the repository, edit `photos.json` (one entry per
photo: id, master file, widths, crop, alternative text), then in this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three to five widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md with where each
photo came from and its licence. Never hotlink; never use a photo whose
licence you cannot state; never use a photo that shows another business's
sign, logo or name.

### What to leave alone

- The request form's rules (validation, request keys, retries, a changed
  form, a paused business) belong to the engine's form controller. Change the
  layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.

## Your registrations, memberships and insurance

The demo names none, because a demonstration business has none. If you are a
member of a trade association (for example the British Sign and Graphics
Association), hold accreditations for working at height or electrical work,
or carry public and products liability insurance, add it **in your own
words** — in the About page text, an answer in Questions and answers, or the
footer's legal line — only when it is true and current, with the cover stated
exactly as your policy states it. Never copy wording or a logo from another
business. Who connects your illuminated signs (your own qualified electrician
or a contractor), and how you work at height, are yours to describe
accurately; the defaults only say it is done by qualified and trained people.

The same goes for consent and prices: the council decides advertisement
consent, not you, and a sign is quoted after it is measured. Never promise
consent, a fitting date or a fixed price on the website.

## What the form never asks

The form asks for an area and a postcode district — never a street address —
and never for vehicle registration numbers, keys or alarm details, or payment
details. Artwork files follow by email once you reply (the form takes no
attachments). If you change the questions in the dashboard, keep it that
way; you collect the full address once the customer has accepted a
quotation, by phone or email.
