# Kerb & Kern — design

**Kerb & Kern (Liverpool, UK) is a fictional demonstration business.** The
name joins the street (the kerb a sign is read from) and the type (kerning,
the spacing of letters a signwriter adjusts by eye). Its contact details are a
reserved `.example` domain and an Ofcom drama-range number (0151 496 0418);
its sample work is illustrated with credited stock photographs (PHOTOS.md);
the shop on its home page, "Fennel & Fig", is invented too.

**Starter:** `signage-branding-company-shopfront-proof` · **Design:** The
Shopfront Proof · **Concepts:** `concepts/signage-branding-company-shopfront-proof/`
(three directions; why this one won).

## The business (research, 2026-11-28)

What a sign company sells, and how a customer asks for it — from the UK
government's guide to outdoor advertisements and signs, the Planning Portal's
pages on advertisement consent, and the request forms and service pages of
several UK sign makers:

- **Seven kinds of work:** shopfront signs (fascia panels, built-up letters,
  projecting and hanging signs, plaques), illuminated signs (lightboxes,
  halo-lit and face-lit letters, LED neon-style signs, trough lights for an
  existing fascia), window graphics (cut-vinyl lettering, opening hours,
  frosting, printed and one-way vision graphics, markings on glass doors and
  screens), vehicle graphics (lettering, part and full wraps, fleets),
  interior and wayfinding signs (reception walls, directions, door and room
  signs, safety signs), branding and sign artwork (logos, refreshes, artwork
  that works at the size of a fascia), and the rest — site hoardings,
  banners, A-boards, plaques, event graphics.
- **The visual is the trade's working method.** A sign company measures and
  photographs the front, then shows the customer the proposed sign drawn on
  that photograph before anything is made; the final artwork is proofed at
  size and signed off. The site's signature is that visual (below); the
  process says "nothing is cut or printed before you approve it".
- **What decides the job:** what kind of sign and where it goes; the
  premises (a shop, a café, an office, a unit); rough sizes (useful, never
  required — everything is measured); whether it lights up (and whether there
  is power near it); whether the building is listed or in a conservation
  area; whether the customer owns or rents (leases often control the
  frontage); an existing sign to remove or reuse; the artwork (a logo with
  files, a logo without them, none yet); where it must be read from (close
  up, across the street, from passing traffic — it decides the letter size);
  and the timing (an opening date is a target, not a booking).
- **Vehicles:** the kind and number of vehicles, how much of each (lettering,
  part wrap, full wrap), the paintwork (film follows the surface; damage and
  repairs show), old graphics to remove, and whether the vehicle is leased
  (many agreements set rules for graphics and their removal). Never the
  registration number before the business replies.
- **Consent, in general terms (England and Wales):** many illuminated signs,
  and some large or high ones, need **advertisement consent** from the
  council; some signs have "deemed consent" within limits; listed buildings
  usually need **listed building consent** as well, and conservation areas
  often have their own guidance; an application can add several weeks. A
  hoarding or an A-board on the pavement may need a licence from the council.
  The site says this plainly and **never promises consent**: the council
  decides. Scotland and Northern Ireland differ (CUSTOMIZE.md).
- **Safety, in general terms:** signs above head height are fitted by trained
  people with the right access equipment; illuminated signs are connected by
  a qualified electrician. No accreditation is claimed — the owner adds their
  own (CUSTOMIZE.md).
- **What not to ask before replying:** a street address (the area and the
  postcode district — "L17" — are enough), vehicle registration numbers, keys
  or alarm details, payment details. Artwork files follow by email (the
  engine takes no attachments, by design).
- **No automated prices.** Every service says how it is quoted ("Quoted
  after a visit to measure", "Quoted for the vehicle and the coverage").

## The idea

A sign company sells something that is read in passing. So the website is
built from the trade's own artefacts:

- **The Shopfront Proof (signature).** The right half of the home page's first
  screen is a real photograph of an empty, unlettered shopfront with a sign
  drawn on it for a fictional shop. Below it, a control desk with proof marks
  at its corners: the **fascia** (painted panel · panel, trough-lit ·
  built-up letters, halo-lit · lightbox), the **window** (frosted band · cut
  lettering · clear glass), **extras** (door vinyl · A-board), five
  two-colour **schemes**, three **lettering** styles (a signwriter's fat
  serif, a wide sans, a tall condensed), **your words**, and **Night view**.
  Night is not decoration: it is how a visitor sees what "unlit", "trough-lit",
  "halo-lit" and "lightbox" mean (an unlit panel goes dark; a trough washes
  its panel; halo letters throw light onto the wall behind; a lightbox
  glows). Each choice shows a short note in plain words; the lit ones carry
  the consent and electrician note exactly where it applies. **Ask for a
  quote with this** opens the request with the service, the parts of the
  shopfront and the lighting chosen, and a line in the notes ("From the
  shopfront visual: …") the visitor can edit. The photograph stays in view
  (sticky) while the desk is worked. It is a plain GET form: without
  JavaScript it still reaches the request page. It says what it is:
  "Visual · stock photograph · fictional name — a sketch to compare ideas,
  not a design, a proof or a size". The sample name is never carried into a
  request; a visitor's own words stay in their browser.
- **The totem.** The left half of the first screen is a black pylon sign: the
  headline in fitted lines, the introduction, the buttons, and at its foot a
  directory of the seven services, like the panels of a building's sign.
- **Fitted lettering.** Every big headline is set the way a signwriter fits
  letters to a fascia: each line runs edge to edge, its size computed from its
  characters (`fitLines` and `capWidth` in `src/site/model.ts`), expanded
  capitals for most lines and tall condensed gold capitals for the words the
  owner marks with `*asterisks*`. Computed, never measured: the build and the
  browser draw exactly the same lines, and a late font cannot move them.
- **The sign wall.** Services hang as sign samples: a photograph with the
  service's name lettered on a plate on four stand-off fixings, each plate in
  its own material — gold leaf on black for shopfronts, light for
  illuminated, frosted film for windows, vinyl in the accent for vehicles, a
  wayfinding panel with its arrow, drop-shadow lettering for branding,
  hoarding green for the one-offs.
- **The job ticket.** The process is a perforated ticket of six stubs.
- **The small print, in large print.** The honest notes — consent, listed
  buildings, landlords, height, electrics, leases — get a black band and the
  largest type on the page instead of a footnote.
- **Street-name plates.** Service areas are Liverpool-style street plates:
  black condensed capitals, the postcode district in red.
- **The footer** ends on the business's name fitted across the full width,
  half below the edge, like a fascia seen from the kerb.

## Type

One family, **Hubot Sans** (variable: width 75–125, weight 200–900; OFL),
loaded once (93 KB, latin, preloaded): **expanded** (125 %, 850–900) for
fascia lettering, titles and the wordmark; **normal** width for reading;
**condensed** (75 %, 700–800) for labels, numbers, the accent lines and the
street plates. **Ultra** (OFL, 15 KB) is used only inside the Shopfront Proof
as the signwriter's serif (the default sample is lettered in it).

Metric-matched fallbacks (`size-adjust`, measured by
`scripts/measure-fonts.mjs`): Arial 101.1 % / Arial Bold 102.9 % for text,
Arial Black 116.5 % for expanded lettering, Arial Narrow Bold 82 % for
condensed. Fitted lines are sized from characters with
`--k-wide: 0.95` / `--k-narrow: 0.5` (measured medians 0.892 / 0.460, widest
lines 0.987 / 0.510: set near the widest so no line runs off its board).

## Colour

| Token | Value | Use |
|---|---|---|
| `--ink` | `#111111` | gloss black: masthead, totem, small print, closing band, text |
| `--paper` | `#f3f2ee` | primer white: the page |
| `--concrete` | `#e7e5df` | concrete: surfaces, the demo banner |
| `--white` | `#fbfaf7` | the desk, cards |
| `--muted` | `#4a4945` | secondary text on paper (8.05:1) |
| `--gold` | `#d8b25c` | gold leaf — **on black only** (9.39:1): the wordmark, accent lines, numbers, focus rings on dark |
| `--red` | `#bb281d` | the postcode districts on the street plates (6.11:1 on white) |
| `--accent` | owner's choice | buttons and links |

Accents the owner may choose (text on primer / on concrete / white on the
accent): Vinyl blue `#1d3fd8` 6.80 / 6.05 / 7.62 (default) · Signal red
`#bb281d` 5.46 / 4.85 / 6.11 · Racing green `#1d5b3e` 7.16 / 6.37 / 8.02 ·
Oxblood `#7a1f2b` 9.11 / 8.10 / 10.20 · Gloss black `#111111` 16.86 / 14.99
/ 18.88. On black, links and focus rings are gold. The Shopfront Proof's
schemes are drawing colours on a photograph, beside written names.

## Composition and rhythm

Home: masthead (a black fascia over a gilt moulding) → the totem and the
Shopfront Proof side by side (stacked on phones: totem, photograph, desk) →
the sign wall (7 / 5 · 4 / 4 / 4 · 6 / 6 columns) → the job ticket → the
small print on black → sample work (three columns, the middle one dropped) →
street plates → the closing band (a fitted gold question) → the footer and its
fitted name. Every section opens on a 6 px black rule — the fascia moulding.

Inner pages share the masthead, a fitted page title (capped, so short titles
do not fill a wall; on a phone a page title simply wraps at one size, so a
long one is never squeezed onto tiny fitted lines), crumbs, and the closing
band. A service page puts its
photograph (for shopfront signs: a lit sketch on the Proof's photograph) under
a plate with its name, its **Included** list, and "Good to know" — the notes
of the small print that concern it.

The request form is five steps — the sign, the place, artwork and timing, you,
check and send — with a row of small fascia boards as its progress: the
current one lit, the done ones lettered.

## Motion

Only on interaction: the Shopfront Proof's night (filters and glows, 0.6 s),
photographs easing on hover, link arrows. Nothing runs endlessly, nothing
moves on load, and under `prefers-reduced-motion` every transition is off.

## Accessibility

One `h1` per page; the headline's fitted lines read as one sentence. Every
control of the Shopfront Proof is a native radio, checkbox, text field or
toggle button (`aria-pressed`), in labelled groups, operable with arrow keys
and Tab; its summary is a polite live region; the drawing itself is
decorative (`aria-hidden`), the words say the same. Focus is visible
everywhere (accent on light, gold on black); touch targets are at least 44
px; axe (WCAG 2.2 AA) is clean on every page, on the Proof at night and on
every step of the form.

## Performance

Static pages, hydrated; one variable font file preloaded; photographs as
AVIF/WebP at three to five widths with `sizes`; the Shopfront Proof's drawing
is CSS over one photograph (no canvas, no script to draw it); supabase-js
loads only on the engine's first backend call, after the page is idle.
