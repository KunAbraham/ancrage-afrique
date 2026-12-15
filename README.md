# Ancrage Afrique

Trilingual (EN/FR/DE) website for Ancrage Afrique, an advisory business
helping the African diaspora retire, invest and farm back in Africa.
Stage 0 is scaffolding only: no pages, design or business logic yet.

## Stack

- Astro (latest stable) with React islands
- Tailwind CSS (via the Vite plugin)
- Cloudflare Workers via `@astrojs/cloudflare` (adapter v15 uses
  `cloudflare.config.ts` and the `cf` CLI instead of Wrangler)
- Supabase JS client (`@supabase/supabase-js`), no tables yet
- TypeScript in strict mode (`astro/tsconfigs/strict`)
- npm as package manager

## Prerequisites

- Node.js LTS (see `engines` in `package.json`; Node 22.23.4+ or 24 LTS)
- npm

## Setup

```bash
npm install
cp .env.example .env   # then fill in real values locally (never commit .env)
npm run dev
```

The Cloudflare adapter server-renders pages by default. Content pages
(About, Services, Farm) will later opt into prerendering with
`export const prerender = true`. Worker settings (name
`ancrage-afrique`, compatibility date, `nodejs_compat`) live in
`cloudflare.config.ts`.

## Scripts

| Script                  | Purpose                                             |
| ----------------------- | --------------------------------------------------- |
| `npm run dev`           | Start the Astro dev server                          |
| `npm run build`         | Run placeholder check (`prebuild`), then build      |
| `npm run preview`       | Preview the production build locally                |
| `npm run astro check`   | Type-check the project                              |
| `npm run check:placeholders` | Scan `src/` for `[[TODO: ...]]` placeholders   |
| `npm run deploy`        | `npm run build && cf deploy --prebuilt`             |

## Environment variables

Names only — see `.env.example` for the template (no secret values here).
Types are enforced by `env.schema` in `astro.config.mjs` (`astro:env`):
`PUBLIC_*` and `SITE_URL` are client/public; everything else is
server/secret and never reaches client bundles.

| Variable                      | Purpose                                    |
| ----------------------------- | ------------------------------------------ |
| `SITE_URL`                    | Public site URL                            |
| `PUBLIC_SUPABASE_URL`         | Supabase project URL (public)              |
| `PUBLIC_SUPABASE_ANON_KEY`    | Supabase anon key (public)                 |
| `SUPABASE_SERVICE_ROLE_KEY`   | Supabase service-role key (server secret)  |
| `RESEND_API_KEY`              | Resend email API key (later stage)         |
| `EMAIL_FROM`                  | From address for outgoing email            |
| `PUBLIC_TURNSTILE_SITE_KEY`   | Cloudflare Turnstile site key (public)     |
| `TURNSTILE_SECRET_KEY`        | Cloudflare Turnstile secret key            |
| `CAL_API_KEY`                 | Cal.com API key (later stage)              |
| `CAL_WEBHOOK_SECRET`          | Cal.com webhook signing secret             |
| `PUBLIC_CAL_LINK`             | Public Cal.com booking link                |

For local Cloudflare secrets, use `.dev.vars` (git-ignored), not `.env`.

## Placeholders

Every unfilled client item is a constant in `src/lib/placeholders.ts`
(format `[[TODO: description]]`). `npm run check:placeholders` scans
`src/` and warns about each one; `npm run build` runs it via `prebuild`.
It only fails the build when `STRICT_PLACEHOLDERS=true` — set that only
on the production build before launch, once real values replace the
placeholders.

## Folder structure

```
src/pages/          Routes (index placeholder only; api/ is empty)
src/components/     UI components (later stages)
src/layouts/        Shared layouts (later stages)
src/i18n/           en.json / fr.json / de.json (empty for now)
src/lib/            supabase.ts clients, placeholders.ts constants
public/logo/        Copied logo assets (later)
scripts/            check-placeholders.mjs
supabase/migrations/ Database migrations (later)
design-assets/      Source design assets (e.g. logo SVGs)
```

## Branch workflow

Feature branch → pull request → Cloudflare preview build → review →
merge to `main`. Secrets live only in `.env` / `.dev.vars` locally and
in Cloudflare Settings → Variables and Secrets in production; never
commit them.
