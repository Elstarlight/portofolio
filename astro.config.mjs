// @ts-check
import { defineConfig } from 'astro/config';

// Ganti `site` dengan domain aslimu nanti (dipakai untuk URL canonical & Open Graph).
// Selama belum punya domain, nilai ini aman dibiarkan.
export default defineConfig({
  site: 'https://elstarlight.github.io',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
