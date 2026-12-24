import { defineCliConfig } from 'sanity/cli';

// Konfigurasi CLI Sanity (dipakai perintah studio:dev / studio:deploy).
// Project ID diambil dari studio/.env — lihat README.
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'isi-project-id-di-env',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
});
