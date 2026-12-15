import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: "ancrage-afrique",
		compatibilityDate: "2026-12-15",
		compatibilityFlags: ['global_fetch_strictly_public', 'nodejs_compat'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
		},
		observability: {
			enabled: true,
		},
	},
});
