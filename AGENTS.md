# Ancrage Afrique: project rules

## Stack

Astro 7 (static pages), Tailwind 4 through @tailwindcss/vite, TypeScript strict. No React unless a feature needs client state; none of the current pages do. Add no dependency without asking (Playwright for testing is approved).

## Never duplicate

- Values: only `src/styles/tokens.css`. Fonts: only `src/styles/fonts.css`.
- Markup: one component per pattern in `src/components/`. Extend with a prop or slot; never copy.
- Site facts (nav, languages, contact details, CTA label and link): only `src/data/site.ts`.
- Lists (steps, services, form options): typed data, mapped. No repeated markup.
- Search for an existing component before creating one.

## Design

Feel: calm, cinematic, warm. A story told one idea at a time, with real photography of land and people.

- Ground: deep forest-night for story sections, warm off-white for reading and forms. Alternate with intent.
- Imagery: full-bleed or large rounded panels. Put a dark overlay behind any text on images.
- Type: large Alegreya headlines in sentence case, with generous space. The home hero and closing section may stagger lines. Body text stays Source Sans 3.
- Accent: light gold for headlines and highlights on dark. Never gold text on light; use gold-ink.
- Shape: pill buttons, large panel radius (24px). Gradients, glass and soft shadows are allowed where they add depth.
- Motion: slow and smooth. Headlines may reveal on scroll, images may crossfade, and one section per page may stay pinned while its content changes.
- Motion limits: never block or hijack scrolling, no loading screen, no animation library without asking. Animate only opacity and transform. With reduced motion or no JavaScript, everything is visible and still.
- Layout: centred for short story statements, left-aligned for reading and forms.
- Mobile: same story in one column, lighter images, no hover-only content.
- No labels above headings, no all-caps (except the wordmark), no one-word colour accents, no arrows in link text, no middle-dot strings.
- Numbers and the root line only for real sequences.
- `docs/mockups/` shows content and order, not styling. Tokens and `design-system.html` win.

## Content

Copy comes from `docs/copy/*.txt`, in sentence case. Do not invent facts, names, dates or prices. Every unfilled value comes from `src/lib/placeholders.ts` (format `[[TODO: ...]]`). When you use copy, convert its `[BRACKETED]` items to these constants. Keep these placeholders visible on the page and list them in your report.

## Quality

Semantic HTML, visible focus, 44px touch targets, no sideways scroll at 360px. Never edit `scripts/check-placeholders.mjs` to make a build pass.

## Done means

`npx astro check` and `npm run build` both run, and you report their real results. `npm run build` runs the source placeholder check (`prebuild`) and the built HTML check (`postbuild`).
