// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL та BASE_PATH задаються при деплої (напр. GitHub Pages: BASE_PATH=/dentalline)
const site = process.env.SITE_URL || 'https://dentalline.if.ua';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  image: { responsiveStyles: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: { build: { assetsInlineLimit: 4096 } },
});
