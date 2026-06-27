// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output, deploy-ready for Cloudflare Pages.
// Update `site` to the production URL before deploying for correct canonical/OG URLs.
export default defineConfig({
  site: 'https://marvels-academy.pages.dev',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Build-time optimization via sharp (resizing, WebP).
    responsiveStyles: true,
  },
});
