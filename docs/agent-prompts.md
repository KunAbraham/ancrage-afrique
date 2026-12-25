# Agent prompts
Run one stage per session, review, commit, then start the next.

## Stage 1: foundation
```
Read AGENTS.md, package.json, scripts/check-placeholders.mjs and design-system.html. First tell me what the placeholder check will block, and any conflict with these rules.
Then: wire Tailwind 4 in astro.config.mjs; create src/styles/global.css importing tailwindcss, fonts.css and tokens.css, with base element styles; configure static output and Astro i18n (en default without prefix; fr and de declared, no pages yet).
Create src/data/site.ts and src/layouts/Base.astro (lang, title, description, font preload for the two upright fonts, skip link, header and footer slots).
Stop and report.
```

## Stage 2: components
```
Following AGENTS.md, build in src/components/: Header (mobile menu using native details or a minimal script; Escape closes it), Footer, LanguageSwitcher (EN current; FR and DE shown as unavailable, not linked), Button (primary, secondary, on-dark; renders a or button), Section (white, mist, forest), StepList and StepCard (the root line in design-system.html), StatCallout, FormField (text, email, tel, select, textarea, checkbox group, radio group; label, hint, error).
Wordmark: src/assets/brand/mark.svg plus "Ancrage Afrique" in font-wordmark.
Show every variant on a dev-only page that is excluded from the production build. Stop and report.
```

## Stage 3: English pages
```
Build Home (/), About (/about), Services (/services), Farm opportunities (/farm-opportunities) and Contact (/contact) from docs/copy/, using only existing components. If something is missing, extend a component.
Contact: all fields from docs/copy/contact.txt and docs/mockups/contact.png. Selects are closed dropdowns (the mockup's open lists are a bug). Mark optional fields, require consent, link the privacy page. There is no backend yet: do not send data or show success. Disable submit and show the contact email beside it.
Stop and report every placeholder left.
```

## Stage 4: placeholder pages
```
Create /webinars, /news, /book, /legal-notice, /privacy and /impressum from ONE shared PlaceholderPage layout plus data. Each has a title, one plain sentence saying it is coming, and a link to Contact. Add noindex. Do not write legal text. Check every header and footer link resolves.
```

## Stage 5: responsive and quality check
```
Add @playwright/test. For every route at 360, 768 and 1280px: assert scrollWidth <= viewport width, no console errors, no broken internal links; save full-page screenshots. Also test the mobile menu by keyboard.
Look at the screenshots, fix problems in the shared component (not per page), rerun. Report what you checked, what you fixed and what still fails.
```
