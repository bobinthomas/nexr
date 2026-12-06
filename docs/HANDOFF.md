# Handoff: NEXR Optronics website

State as of 6 December 2026, branch `feat/nexr-site` (not merged into `main`).

## What this is

A standalone marketing site for NEXR Optronics, a joint venture of NetrX Systems and Rayonix that does build-to-print electro-optic manufacturing in Mahape, Navi Mumbai. It is a review preview: every page is `noindex`, and it is not deployed yet.

Read these first, in this order:

1. `CLAUDE.md`: the rules for this repo (copy, colours, motion, performance). Follow them.
2. `docs/superpowers/specs/2026-12-05-nexr-site-design.md`: the approved design.
3. `README.md`: setup, environment variables, deploy steps and the "Before launch" checklist.
4. `docs/content/nexr-homepage-copy.md`: the client's homepage copy. Use it word for word.

## Where things live

| Area | Files |
|---|---|
| All copy | `src/content/` (`home.ts` is client copy; `pages/*.ts` is drafted inner-page copy; `site.ts` has nav, parents, contact, enquiry types) |
| Missing client facts | `ph("...")` placeholders in `src/content/`, shown on the page by `TextOrPlaceholder`. List them with `pnpm check:placeholders` |
| Colours and type sizes | `src/lib/tokens.ts` only. Tailwind exposes them as `nexr-*` colours, `type-*` classes and `--nexr-*` CSS variables. A unit test fails on any hex or `rgb(` literal elsewhere in `src/` |
| Animation | `src/lib/motion.ts` (`useScrollMotion`: one shared scheduler, GSAP loaded after idle) and `src/lib/motion-config.ts` (`PIN_QUERY`, `PIN_SCRIPT`) |
| Held (pinned) sections | Hero, product domains rail, quality timeline. Each is a `[data-pin-wrap]` wrapper with a `[data-pin-stage]` sticky stage. CSS in `src/app/globals.css` reserves the scroll length when `html[data-pin="on"]`, which an inline script in `src/app/layout.tsx` sets before first paint. Use the Tailwind `pin:` variant for held-only styles |
| Visuals | `src/components/visuals/` (aperture, beam, domain line drawings, corner ticks, grid) |
| Pages | `src/app/*/page.tsx`; homepage sections in `src/components/home/`; inner page parts in `src/components/inner/` |
| Enquiry form | `src/components/partner/PartnerForm.tsx`, `src/lib/partner-validation.ts`, edge route `src/app/api/partner/route.ts` |
| Facility photos | Cropped from `assets/source/facility-collage.png` by `scripts/crop-facility.mjs`; mapping in `src/content/facility-images.ts` |
| Brand assets | `pnpm make:brand` writes `src/app/icon.svg` and `public/og-image.png` from the tokens |
| Copy draft for the client | `pnpm export:copy` writes `docs/content/inner-pages-draft.md` from the content files |

## How it behaves (do not break these)

- Every word is in the server HTML. Nothing may start hidden before JavaScript runs.
- With `prefers-reduced-motion: reduce`, nothing moves and nothing is held.
- Sections are held only when the window is at least 1024×700 with motion allowed (`PIN_QUERY`). Smaller windows, phones and no-JS get a normal stacked layout. Held stages are sized from the window height so text and buttons always fit on screen.
- The page height must be the same before and after animation starts (no GSAP `pin: true`, no pin-spacers). Use the CSS holds instead.
- Animate only `transform` and `opacity`. Blue appears only on buttons, big numbers, active states, link hover and light beams.
- NetrX Systems and Rayonix always get equal billing.
- Inner-page copy adds no facts beyond the client's homepage copy.
- Without `RESEND_API_KEY` and `PARTNER_TO`, the enquiry route logs in development and answers 503 in production. Do not change that to a false success.

## Commands

```bash
pnpm install
pnpm dev                      # http://localhost:3000
pnpm test                     # unit tests (Vitest)
pnpm test:e2e                 # browser tests (Playwright, needs Google Chrome); builds and serves on :3100
pnpm check:links              # after a build
pnpm check:placeholders       # --strict fails while any remain
node scripts/lighthouse.mjs   # with `pnpm start -p 3100` running
```

Last full run: 40 unit tests and 199 browser tests passing; Lighthouse 98 to 100 on mobile and desktop, accessibility 100, CLS 0.

## Gotchas

- TypeScript is pinned to 5. TypeScript 7 has no JavaScript API, and Next 15 needs it to load `next.config.ts`.
- `@cloudflare/next-on-pages` is deprecated upstream but still builds and deploys this site. Moving to OpenNext is a separate task.
- `pnpm deploy` is a built-in pnpm command. Use `pnpm run deploy`.
- Playwright reuses any server already on port 3100. If tests behave as if your changes are missing, stop the old server first (`pkill -f next-server`, or end the process on Windows).
- `scripts/patch-nop.js` exists for building on Windows, as on the Rayonix site.
- `src/app/layout.tsx` sets `suppressHydrationWarning` on `<html>` because the inline script adds `data-pin` before React hydrates.

## Open work

**Needs Bobin or the client (not code):**

- Connect the repo to Cloudflare Pages (settings in `README.md`) and run PageSpeed on the live preview.
- Client inputs: NEXR logo (for the real blue), leadership, NetrX Systems and Rayonix descriptions and links, certifications, address, enquiry email, phone, photos of the cleanroom and the integration area, and confirmation of the "01 / WHO WE ARE" and "02 / NEXR — At a Glance" eyebrow numbers.

**Known small issues, deferred from the final review (fix only when asked):**

1. Turnstile: the token is reused after an error, and the form can be sent before a token arrives. Matters once Turnstile keys are set.
2. `/api/partner`: line breaks in single-line fields can add fake lines to the email body; no request size cap or `Content-Type` check.
3. Printing or saving as PDF leaves blocks that have not been revealed at opacity 0. Needs an `@media print` reset.
4. `check:placeholders --strict` cannot see the privacy draft note, the temporary wordmark, the placeholder blues or `onboarding@resend.dev`; nothing blocks `SITE.indexable = true` while placeholders remain.
5. The 404 page inherits the homepage title and canonical URL.
6. Test gaps: overflow clipped inside `main` is not caught by the layout tests; axe runs only with reduced motion; the crop test rewrites tracked images on each run.
7. On phones the logo link is announced as "NEXR home".
8. At launch: check HSTS `includeSubDomains` against the client's domain; `public/llms.txt` copy lives outside `src/content`.

## Working style for this repo

- Write the failing test first, watch it fail, then fix.
- Run `pnpm test` and `pnpm test:e2e` before saying anything is done.
- Commit in small steps on `feat/nexr-site` and do not merge into `main` or push without asking.
