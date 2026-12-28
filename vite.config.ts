// Plain Vite config: TanStack Start, React, Tailwind and the @/ path alias, nothing hidden.
// The page is prerendered to static HTML, so any static host can serve dist/client.
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { parseSiteConfig } from './src/config/schema.ts';
import { siteConfig } from './src/site.config.ts';

/** Fails `vite build` and `vite dev` at startup when src/site.config.ts doesn't match the schema. */
function validateSiteConfig(): Plugin {
  return {
    name: 'validate-site-config',
    buildStart() {
      parseSiteConfig(siteConfig);
    },
  };
}

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    validateSiteConfig(),
    tailwindcss(),
    tanstackStart({ prerender: { enabled: true, crawlLinks: true } }),
    viteReact(),
  ],
});
