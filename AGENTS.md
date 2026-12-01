# For AI coding agents — the Kerb & Kern starter

A static website for a signage and branding company on the Service Business
Engine (`@profitstudio/service-business-engine` 1.0.0 from npm, pinned: `service-business-engine.lock.json`). Vite 8 + React 19 + TypeScript,
plain CSS. The engine's own rules come first — read them in the installed
package:

```
node_modules/@profitstudio/service-business-engine/docs/AGENT-GUIDE.md   rules for agents (secrets, setup, exit codes)
node_modules/@profitstudio/service-business-engine/docs/VITE.md          build, pages, hosting
node_modules/@profitstudio/service-business-engine/docs/API.md           every function
```

## Rules

1. **Engine boundaries.** Use only the package's public entries
   (`virtual:service-business-engine`, `…/form`, `…/react`, `…/demo`,
   `…/vite`, the root). Never import from `node_modules/…/dist/*` paths, never
   query a table, never put a secret anywhere in this folder. Never build a
   second dashboard: `/admin/` is the engine's.
2. **The form's rules are the engine's.** `src/quote/QuoteForm.tsx` lays out
   the controller's state; validation, request keys, retries, paused and
   changed forms stay in the controller.
3. **Pages are written at build time.** `src/site/templates.tsx` renders the
   same components as the browser from **published** data; `main.tsx` takes
   the HTML over (hydration). Anything that renders differently on the server
   and in the browser (dates of "now", random values, browser-only APIs during
   the first render) breaks it — use `useMounted()` for browser-only parts.
4. **Content is bounded.** New owner-editable content goes into
   `src/site/content.ts` with a default and a stable id; never an unrestricted
   page builder. Accent colours only from `ACCENTS` (contrast-checked).
5. **Honesty.** Kerb & Kern, its sample shop and its projects are
   demonstration content; the bundled photographs are real stock photographs
   (Pexels licence, PHOTOS.md), never presented as this business's work. Never
   generate photographs with AI, never add a visible stock credit or branding,
   never pair unrelated photos as a before and after, never invent reviews,
   ratings, certifications, memberships, years in business, warranties or
   guarantees. Demo data stays fictional (`.example`, drama-range numbers).
   Signs especially: **no real brand, logo or trading name** in a photograph
   or on a sign the site draws (the Shopfront Proof's sample name is
   fictional; a visitor's own words stay in their browser); advertisement
   consent, listed building consent, landlords and leases are described in
   general terms only, never as "we guarantee consent"; electrical connections
   are always by a qualified electrician; no automated prices.
6. **The Shopfront Proof is drawn to one photograph.** `src/components/ShopfrontProof.tsx`
   places the sign, the glass, the door vinyl and the A-board in percentages
   of the `storefront` photograph's frame (4000 × 2700, aspect-locked) and
   sizes the lettering from its characters (`letterSize`, `capWidth`) — never
   measured, so the build and the browser draw the same thing. Replacing that
   photograph means re-measuring every position in `src/styles/index.css`
   ("The fascia sign", "The glass", "The door and the pavement"). Its
   `sign_parts` and `lighting` ids (`src/site/mockup.ts`) are the niche's
   option ids in `src/site/niche.ts`; keep them in step.
7. **Fitted lettering is computed.** Headlines are split into lines and sized
   from `capWidth` (`src/site/model.ts`) and the `--k-wide` / `--k-narrow`
   constants (`src/styles/index.css`), measured by `scripts/measure-fonts.mjs`.
   Change the type, re-measure.
8. **The form never collects what a sign maker must not ask first.** An area
   and a postcode district only (no street address), no vehicle registration
   numbers, keys, alarm codes or payment details. Do not add such questions.
9. **Modes never stand in for each other.** No demo or preview fallback in a
   live build; the demo makes no network request.
10. **The security check is the engine's and optional.** `src/quote/QuoteForm.tsx`
    uses `useTurnstile` + `<Turnstile>` (README, “A security check on the
    form”). Never load Cloudflare's script yourself; never put the Turnstile
    secret key in a `VITE_` variable (it goes in `.sbe/setup.env`). Off — no
    `VITE_TURNSTILE_SITE_KEY` — nothing renders and nothing loads.
11. **Upgrading the engine** — README "Updating the engine"; always
    `npm run verify:engine` afterwards.

## Checks before you finish

```bash
npm run typecheck && npm run build:demo && npm test
```
