import { defineConfig } from 'astro/config';

// Pages build as flat .html files with relative links, so the site works
// on any static host (Vercel, Netlify, Cloudflare Pages) and in previews.
export default defineConfig({
  site: 'https://cobywatts.com',
  build: { format: 'file', inlineStylesheets: 'always' },
  trailingSlash: 'never',
});
