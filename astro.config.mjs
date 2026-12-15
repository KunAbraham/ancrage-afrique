// @ts-check
import { defineConfig, envField } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()]
  },

  // Server-render pages by default on Cloudflare Workers (Astro's default is
  // 'static', so it must be set explicitly). Content pages (About, Services,
  // Farm) will later opt into static generation with
  // `export const prerender = true`.
  output: 'server',
  adapter: cloudflare(),

  env: {
    schema: {
      // Public values: safe to expose to the client (context: 'client', access: 'public').
      SITE_URL: envField.string({ context: 'client', access: 'public', default: 'http://localhost:4321' }),
      PUBLIC_SUPABASE_URL: envField.string({ context: 'client', access: 'public' }),
      PUBLIC_SUPABASE_ANON_KEY: envField.string({ context: 'client', access: 'public' }),
      // Server secrets (context: 'server', access: 'secret') are never bundled into client code.
      SUPABASE_SERVICE_ROLE_KEY: envField.string({ context: 'server', access: 'secret' }),
      // The values below are optional for now, because Resend, Turnstile and
      // Cal.com are set up in a later stage.
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      EMAIL_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CAL_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CAL_WEBHOOK_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      PUBLIC_CAL_LINK: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
});
