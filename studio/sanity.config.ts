import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

// Project ID diambil dari studio/.env (SANITY_STUDIO_PROJECT_ID).
// Lihat README bagian "Membuat project Sanity".
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'isi-project-id-di-env';
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';

export default defineConfig({
  name: 'portofolio-maximillian',
  title: 'Portofolio Maximillian',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Konten Portofolio')
          .items([
            S.listItem()
              .title('Pengaturan Situs & Profil')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Pengaturan Situs & Profil'),
              ),
            S.divider(),
            S.documentTypeListItem('project').title('Proyek'),
            S.documentTypeListItem('skillGroup').title('Grup Skill'),
            S.documentTypeListItem('certificate').title('Sertifikat'),
            S.documentTypeListItem('timelineItem').title('Timeline Perjalanan'),
            S.documentTypeListItem('socialLink').title('Link Sosial / Kontak'),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
});
