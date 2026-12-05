# NEXR Optronics website: design

Date: 5 December 2026
Status: approved by Bobin, 5 December 2026
Moves to `docs/superpowers/specs/` in the new repo once it exists.

## 1. Intent

NEXR Optronics is a joint venture between NetrX Systems and Rayonix. It does build-to-print electro-optic (EO) manufacturing, precision assembly, integration and testing for defence programmes, from a facility in Mahape, Navi Mumbai. Its pitch: international technology access combined with Indian manufacturing execution, leading to progressive localisation.

NEXR needs its own standalone website, separate from the Rayonix site. The client has written the homepage copy (Google Doc "Nexr Website", id `1HIGvEUQUpHLYjgDvxFURUoorUvUXk73fgUHNA-8ZO68`). Bobin's direction: black theme, a palette of black, grey, white and blue, with the blue taken from the X in the NEXR logo, and modern scroll-driven animation.

**Who the site is for (inferred from the copy, not stated by the client):**

- International EO technology owners looking for an Indian manufacturing and transfer-of-technology partner
- Indian defence buyers and prime integrators with a build-to-print requirement
- Anyone doing due diligence on NEXR: they want proof of facility, process and experience

**What the site must do:** build credibility (facility, process, people) and lead to one action, "Partner With Us".

## 2. Goals, non-goals, anti-goals

**Goals**

- A full standalone site: Home plus six inner pages (section 5)
- Homepage copy taken from the client's doc; inner-page copy drafted by Claude from that doc, for client review
- Black, grey, white and blue, with blue as the only accent
- Scroll-driven animation with an optics theme (lens, aperture, light beam, reticle)
- The same performance bar as the Rayonix site: PageSpeed 98+, LCP under 1.2s, CLS 0

**Non-goals (v1)**

- No CMS, admin area, blog, news or careers section
- No individual product pages, specifications or downloadable datasheets
- No Figma design pass: the design happens in code
- No changes to the Rayonix site in this project (see 9.5)

**Anti-goals (failures even if the site works)**

- It looks like a recoloured Rayonix site
- It claims things NEXR cannot back up: certifications, customers, product specs, dates or numbers that are not in the client's doc. For a defence audience this destroys trust, and specific product detail may be restricted
- Animation gets in the way of reading, slows the site, or feels gimmicky. Someone on a slow connection or with reduced motion turned on must get every word
- Blue is used everywhere and stops meaning anything

## 3. Approaches considered

1. **New repo built on the Rayonix groundwork (picked).** A fresh Next.js project that copies only what is proven in `bobinthomas/rayonix`: the token and type-scale setup, the GSAP cleanup pattern, a few UI components, the Cloudflare build and deploy scripts, and the performance rules. Chosen because a seven-page site with heavy scroll animation matches what Bobin already runs, and a clean start keeps NEXR visually and technically independent.
2. **Fork the Rayonix repo and strip it.** Fastest first preview, but brings the CMS, admin, D1 database, mega menu, product routing and red theme along, all of which would need deleting. Rejected.
3. **Astro with GSAP.** Lightest pages, but a new framework for Bobin and no direct reuse of the Rayonix React components. Rejected.

## 4. Technical foundation

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript strict, all public pages statically generated |
| Styling | Tailwind CSS 3.4 with a `tokens.ts` file and the generated `type-*` classes, same pattern as Rayonix |
| Animation | GSAP 3 + ScrollTrigger, always inside `gsap.context()` with cleanup. Native scrolling, no smooth-scroll library (Claude's call: better for accessibility and performance) |
| Hosting | Cloudflare Pages, new project `nexr-site`, preview at `nexr-site.pages.dev`, built with `@cloudflare/next-on-pages` and Wrangler |
| Package manager | pnpm |
| Repo | New GitHub repo `bobinthomas/nexr` (name is Claude's call). Bobin creates it; this session cannot push to a new repo without access |

**Copied from Rayonix and adapted:** `src/lib/tokens.ts` structure and the type-scale Tailwind plugin, `Reveal`, `AnimatedCounter`, `CTAButton` (restyled), the `scripts/` build, deploy and link-check scripts (project name changed, Windows patch kept), `public/_headers`, and the engineering rules from `GEMINI.md` rewritten as the new repo's `CLAUDE.md`.

**Not copied:** CMS, admin, D1, R2, mega menu, newsletter, careers, product routing, the Gordita font files, the red tokens, the 80 MB source video.

**Performance and quality rules (carried over):** GPU-only animation (`transform` and `opacity`), no blur animated on scroll, every image and canvas has a set size or aspect ratio, `next/font` only, `next/image` in AVIF or WebP with only the hero marked priority, `prefers-reduced-motion` respected everywhere, no heavy canvas or WebGL below 768px.

## 5. Site map

| Path | Page | Source of copy |
|---|---|---|
| `/` | Home | Client doc, used as written |
| `/about` | About NEXR: the joint venture, equal profiles of both parents (NetrX Systems and Rayonix, each with logo, short description and link), leadership, the 65+ years of combined experience, the localisation mission | Drafted from the doc's "Who we are" and "Technology ecosystem"; parent descriptions and leadership come from the client |
| `/capabilities` | The four core capabilities in depth, the build-to-print model, and the five-stage process (Define, Industrialise, Build, Verify, Accept) | Drafted from "Core capabilities" and "Quality & process" |
| `/product-domains` | One page with a section per domain (weapon-mounted EO, night vision, laser systems, surveillance, airborne payloads) and anchor links | Drafted from "Product domains" |
| `/technology-ecosystem` | Global access, transfer of technology, Indian manufacturing, progressive localisation, and how a technology owner works with NEXR | Drafted from "Technology ecosystem" |
| `/facility` | The Mahape facility: cleanroom, optical assembly areas, integration, environmental stress screening, testing and inspection, quality infrastructure, and certifications | Drafted from "Facility & infrastructure" and "Quality & process"; certifications come from the client |
| `/partner` | "Partner With Us": enquiry form and contact details | Drafted from "Final CTA" |
| `/privacy` | Privacy notice for the form | Plain draft, marked for client legal review |
| 404 | Not found | Claude |

Product domains are one page rather than five because the doc gives one line per domain, and as a build-to-print manufacturer NEXR builds to customers' designs rather than selling its own catalogue (Claude's call).

**Navigation:** logo, About, Capabilities, Product Domains, Ecosystem, Facility, and a "Partner With Us" button. Sticky header with a dark glass background after the hero. Mobile: full-screen menu.

**Footer:** "A joint venture of NetrX Systems and Rayonix" with both logos and links to both sites, page links, address, email, LinkedIn, privacy, copyright. The two parents get equal billing everywhere they appear (Bobin's decision).

**Homepage buttons:** "Discover NEXR" goes to `/about`; each section's "Explore…" button goes to its inner page; "Partner With Us" goes to `/partner`.

## 6. Visual system

### Colour (placeholders until the logo arrives)

| Token | Value | Use |
|---|---|---|
| `canvas` | `#050607` | Page background |
| `panel` | `#0E1114` | Cards, raised areas |
| `panel-2` | `#161A1E` | Hover, inputs |
| `hairline` | `#22272C` | 1px borders and grid lines |
| `text-primary` | `#F4F6F8` | Headings and body |
| `text-secondary` | `#B8C0C7` | Supporting text |
| `text-muted` | `#8A939B` | Labels, metadata |
| `accent` | `#2563EB` placeholder | Filled buttons and fills behind white text (white on it: 5.2:1) |
| `accent-bright` | `#4C8DFF` placeholder | Blue text, lines, beams and numbers on black (6.3:1 on canvas) |

The real blue gets sampled from the X in the NEXR logo. Because a single blue rarely works both as a button fill and as text on black, the logo blue becomes whichever of the two it suits, and the other is derived from it to meet WCAG AA (4.5:1). Blue is used only for buttons, the big numbers, active states, links on hover and the light beams.

### Type

- Display and body: **Geist**; labels, section numbers and figures: **Geist Mono** (both open licence). Claude's call: Gordita is licensed to Rayonix, and a different face helps NEXR stand apart.
- Big tight headlines (tracking about -0.03em), uppercase headings as in the client's doc, mono eyebrows such as `03 / CORE CAPABILITIES`.
- Type scale defined once in `tokens.ts`, mobile and desktop sizes, same mechanism as Rayonix.

### Shapes and details

- Square section edges, 1px hairlines, small 2 to 4px radii inside cards and buttons only
- Optics details used sparingly: thin crosshairs at card corners, a faint measurement grid in some backgrounds, mono coordinate-style labels

### Imagery

- **Facility:** the only NEXR photos are six shots of white labs, currently available only as one collage (`public/assets/ecosystem-nexr.png` in the Rayonix repo, 2656 × 1562). They are cropped out for now and treated (darkened, cool tone) to sit on black. Originals would be better (see section 10).
- **Product domains and other visuals:** no photography exists. Visuals are drawn in code (SVG and canvas line work: a sight reticle, a low-light scene, a laser path, a scanning arc, a gimbal), in white, grey and blue line art. No stock photos of weapons or soldiers (Claude's call: they read as generic and invite questions about what NEXR actually makes).
- **Logo:** a temporary "NEXR" wordmark with the X in the placeholder blue until the real file is supplied.

## 7. Motion

Shared rules: one easing family (`cubic-bezier(0.16, 1, 0.3, 1)`), text is readable without any animation running, no more than three pinned sections on the homepage, and every effect has a reduced-motion version (content shown, no movement) and a simpler mobile version.

### Homepage, section by section

1. **Hero:** a lens aperture (iris blades drawn in SVG) frames the headline "Advanced electro-optic systems". The page loads with the aperture partly open and the headline fully readable, even before JavaScript runs, so the headline is the fast-loading main element. As you scroll, the blades rotate fully open and the subline and button come through. Pinned for about one screen. Mobile: the aperture finishes opening once on load, no pin. (Claude's call: the headline is never hidden behind the animation.)
2. **Who we are:** "The strength of two. The expertise of one." Two light beams, one from each side (NetrX Systems, Rayonix), meet and form one beam as the section enters.
3. **At a glance:** the four figures (65+, 1,200, 3, 5) count up in mono numerals when they come into view.
4. **Core capabilities:** four cards move into place like optical elements lining up on a rail, each one slightly after the last.
5. **Product domains:** pinned; scrolling moves sideways through the five domains, each with its line drawing. Mobile: a normal vertical stack.
6. **Technology ecosystem:** a single beam travels through four points from left to right (Global access, Technology transfer, Indian manufacturing, Progressive localisation) and lights each one as it passes.
7. **Facility:** the treated facility photos move at slightly different speeds for depth, with numbered pins for the five facility highlights.
8. **Quality and process:** pinned; a progress line fills through the five stages, Define to Accept. It ends with "If it doesn't pass, it doesn't ship" appearing like a stamp.
9. **Final CTA:** the aperture from the hero closes to a point of blue light behind the "Partner With Us" button.

### Inner pages

Lighter: a short hero with one signature effect related to the page (for example, the five-stage line on Capabilities, the beam on Ecosystem), then simple reveal-on-scroll for the rest.

## 8. Content

- **Homepage:** the client's copy as written, including the British spelling ("specialised", "programme", "localisation"). Claude does not rewrite it.
- **Inner pages:** Claude drafts them from the doc. Rules: no facts that are not in the doc; same tone and spelling as the doc. The client will send real details (Bobin's decision), so the pages include sections for leadership, the two parent companies and certifications. Until those details arrive, each shows a clearly marked placeholder, built so that the real content drops in without layout changes. If any of these never arrive, that section is removed rather than left as a placeholder at launch.
- **Where the draft lives:** a new Google Doc next to the client's original, called "Nexr Website: inner pages draft", one tab per page, so the client can comment where they already work (Claude's call). The site is built from the draft and updated after client review.
- **SEO:** a title and description per page, Open Graph image, sitemap, robots, Organization structured data, `llms.txt`. Domain to be set later; canonical URLs come from one config value.

## 9. Behaviour details

### 9.1 Partner With Us form

- Fields: name, organisation, role, email, phone (optional), enquiry type (Build-to-print manufacturing, Assembly, integration and testing, Technology transfer partnership, Other), message
- A visible note: do not send drawings, specifications or controlled documents through the form
- Spam protection: Cloudflare Turnstile
- Sending: an API route that checks Turnstile and emails the enquiry via Resend, the same pattern as the Rayonix `/api/contact` route. In development it logs instead of sending
- Success and error states on the page; no file upload

### 9.2 Analytics

Cloudflare Web Analytics only: no cookies, so no consent banner, and almost no cost to page speed (Claude's call). If the client later wants GA4 or similar, that brings a consent banner and a wider privacy notice.

### 9.3 Accounts

Built in Bobin's GitHub, Cloudflare and Resend accounts, and handed over to the client's accounts at launch if they want ownership (Claude's call).

### 9.4 Accessibility

WCAG 2.2 AA: colour contrast as in section 6, keyboard access to the menu and form, visible focus rings in `accent-bright`, alt text on photos, decorative drawings hidden from screen readers, reduced motion respected.

### 9.5 Rayonix site mismatch (separate task)

The Rayonix site's `/ecosystem/nexr-optronics` page describes neXr as a sensing company ("See More. Detect Better.", EO/IR, thermal, LiDAR, RF sensing). The client's doc describes a build-to-print manufacturer. This design treats the doc as correct. Updating the Rayonix page, and linking it to the new site, is a separate task for later.

### 9.6 Finish line and preview

This project ends at a **review preview** on `nexr-site.pages.dev` (Bobin's decision). The preview is open to anyone with the link and kept out of search engines with `noindex` in `robots` and an `X-Robots-Tag` header (Bobin's decision).

Launch is a later, separate step: connect the domain, set canonical URLs, verify a Resend sending domain on it, register Turnstile for the real hostname, and remove `noindex`.

## 10. Known gaps (placeholders until supplied)

- NEXR logo file, ideally SVG (sets the real blue)
- Leadership names, roles and photos
- NetrX Systems logo, short description and website; Rayonix logo and short description for the NEXR context
- Certifications held (or in progress)
- Full facility address, enquiry email, phone, LinkedIn URL
- Original, full-size facility photos
- Where form enquiries should be sent
- Domain name (needed only at launch)

## 11. Left to the builder

- Component breakdown, file structure and naming
- Exact animation timings and distances, within section 7
- The line drawings for each product domain, within section 6
- Breakpoints and responsive layout details
- Testing approach (at minimum: build passes, link check passes, Lighthouse on Home and one inner page, keyboard pass on menu and form)
