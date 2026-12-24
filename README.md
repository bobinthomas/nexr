# NEXR Optronics website

Standalone site for NEXR Optronics, a joint venture of NetrX Systems and Rayonix: build-to-print electro-optic manufacturing, assembly, integration and testing in Mahape, Navi Mumbai.

Black, grey, white and blue, with optics-themed scroll animation (lens aperture, light beams, process line). Next.js 15, Tailwind, GSAP, Cloudflare Pages.

- Rules for working in this repo: `CLAUDE.md`
- Design: `docs/superpowers/specs/2026-12-05-nexr-site-design.md`
- Build plan: `docs/superpowers/plans/2026-12-05-nexr-site.md`
- Client homepage copy (source of truth): `docs/content/nexr-homepage-copy.md`
- Drafted inner-page copy for client review: `docs/content/inner-pages-draft.md` (regenerate with `pnpm export:copy`)

## Pages

`/`, `/about`, `/capabilities`, `/product-domains`, `/technology-ecosystem`, `/facility`, `/partner`, `/privacy`, plus a 404. All copy lives in `src/content/`.

## Local setup

Requires Node 20+ and pnpm.

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

## Tests and checks

```bash
pnpm test                 # unit tests (Vitest): tokens contrast, copy, SEO, validation, API route, image crops
pnpm test:e2e             # browser tests (Playwright, uses installed Google Chrome); builds and starts the site on :3100
pnpm check:links          # after a build: broken links, missing anchors, one h1 per page, img alt
pnpm check:placeholders   # lists every client detail still missing; --strict fails if any remain
node scripts/lighthouse.mjs   # with `pnpm start -p 3100` running: Lighthouse scores for / and /capabilities
```

Last local Lighthouse run (5 December 2026): Home mobile 98 performance, 100 accessibility, 100 best practices, CLS 0; desktop 100 across the board. Capabilities mobile 95, desktop 100.

## Environment variables

Copy `.env.example` to `.env.local` for local use, and set the same values in Cloudflare Pages for the deployed site.

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph. Defaults to `https://nexr-optronics.pages.dev` |
| `RESEND_API_KEY` | Sending Partner With Us enquiries by email |
| `PARTNER_TO` | Where enquiries go. Without it (or without the API key) enquiries are only logged in the Cloudflare function logs |
| `PARTNER_FROM` | Sender address. Defaults to `NEXR Website <onboarding@resend.dev>` until a domain is verified in Resend |
| `TURNSTILE_SECRET_KEY` | Server-side spam check for the form |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Shows the Turnstile widget on the form. Leave empty to hide it |

## Deploy (Cloudflare Pages)

Recommended: connect the GitHub repo in Cloudflare Pages so every push to `main` deploys.

- Project name: `nexr-optronics`
- Framework preset: Next.js
- Build command: `npx @cloudflare/next-on-pages@1`
- Build output directory: `.vercel/output/static`
- Compatibility flag: `nodejs_compat` (Settings, Functions)
- Turn on Cloudflare Web Analytics for the project (no cookies, no banner needed)

Or deploy from your own machine: `npx wrangler login`, then `pnpm run deploy` (plain `pnpm deploy` is a different, built-in pnpm command).

### Known build notes

- `@cloudflare/next-on-pages` is deprecated upstream in favour of the OpenNext adapter. It still builds and deploys this site; moving to OpenNext is a separate task.
- TypeScript is pinned to 5: TypeScript 7 has no JavaScript API, which Next 15 needs to read `next.config.ts`.
- `scripts/patch-nop.js` and the Git Bash path in `scripts/deploy.js` are for building on Windows, as on the Rayonix site.

## Before launch

The site is currently a review preview: every page is `noindex`, and `robots.txt` blocks all crawlers. Before going live:

1. Connect the real domain in Cloudflare Pages and set `NEXT_PUBLIC_SITE_URL` to it.
2. Set `SITE.indexable = true` in `src/content/site.ts` (this switches the robots meta and `robots.txt`), and remove the `X-Robots-Tag` header from `next.config.ts` and `public/_headers`.
3. Verify the domain in Resend, then set `PARTNER_FROM` (an address on that domain) and `PARTNER_TO`.
4. Register Cloudflare Turnstile for the real hostname and set both Turnstile keys.
5. Replace the placeholder blues (`accent`, `accentBright` in `src/lib/tokens.ts`) with the blue from the X in the NEXR logo, swap the temporary wordmark in `src/components/layout/Logo.tsx` and `src/app/icon.svg` for the real logo, run `pnpm make:brand`, and rerun `pnpm test` (the contrast test checks the new blues).
6. Replace the facility photos with full-size originals if the client has them (`assets/source/`, then `node scripts/crop-facility.mjs` or swap files in `public/images/facility/`).
7. Fill every client detail until `pnpm check:placeholders --strict` passes, or remove sections whose details will not come.
8. Run PageSpeed on the live site and record the scores here.
9. Update the Rayonix site's `/ecosystem/nexr-optronics` page: it still describes neXr as a sensing company, which conflicts with this site.
