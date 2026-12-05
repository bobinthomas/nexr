# NEXR Optronics website: rules for anyone working in this repo

Spec: `docs/superpowers/specs/2026-12-05-nexr-site-design.md`. Plan: `docs/superpowers/plans/2026-12-05-nexr-site.md`.

## Content
- All copy lives in `src/content/`, never in components.
- Homepage copy is the client's, word for word (`docs/content/nexr-homepage-copy.md`). Do not rewrite it.
- Inner-page copy adds no facts beyond that doc: no numbers, names, certifications, customers, dates or product specifications. Anything that needs a real fact is a `ph("what is needed")` placeholder. British spelling.
- NetrX Systems and Rayonix always get equal billing.

## Visual
- Colours and type sizes come only from `src/lib/tokens.ts` (Tailwind `nexr-*` colours, `type-*` classes). No hand-written `text-[NNpx]`.
- Blue only on buttons, big numbers, active states, link hover and light beams.
- Sections (`section`, `header`, `footer`) have square edges. Radii of 2 to 4px only inside cards and buttons. 1px hairlines in `nexr-hairline`.
- No stock photos of weapons or soldiers. Visuals are line drawings in code.

## Motion
- GSAP + ScrollTrigger only through `useScrollMotion` in `src/lib/motion.ts` (wraps `gsap.context()` and cleanup).
- Animate only `transform` and `opacity`. Never animate blur on scroll. Native scrolling, no smooth-scroll library.
- Easing `cubic-bezier(0.16, 1, 0.3, 1)` (GSAP `expo.out`).
- Server HTML must show every word: nothing starts hidden before JavaScript runs.
- `prefers-reduced-motion: reduce`: content shown, no movement, no pinning.
- Below 768px: no pinning, no canvas, no heavy drawing animation.
- At most three pinned sections on the homepage.

## Performance
- PageSpeed 98+, LCP under 1.2s, CLS 0.
- Every `img`, `video`, `canvas` has width and height or an aspect ratio.
- Fonts only via `next/font` (`geist`). Images via `next/image` in AVIF or WebP; only the hero may use `priority`.

## Preview vs launch
- The site is a review preview: `SITE.indexable = false`, robots `noindex, nofollow`, `X-Robots-Tag` header, robots.txt disallows all. The README "Before launch" list says what changes at launch.

## Commands
- `pnpm dev`, `pnpm build`, `pnpm test` (Vitest), `pnpm test:e2e` (Playwright, system Chrome), `pnpm check:links`, `pnpm check:placeholders`.
- TypeScript is pinned to 5 (TS 7 has no JS API, which Next 15 needs).
