import { defineField, defineType } from 'sanity';

export const project = defineType({
  name: 'project',
  title: 'Proyek',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Judul proyek',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug URL',
      type: 'slug',
      options: { source: 'title', maxLength: 80 },
      description: 'Alamat halaman detail: /proyek/<slug>/ — klik Generate.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'string',
      options: {
        list: [
          { title: 'Web', value: 'web' },
          { title: 'Mobile', value: 'mobile' },
          { title: 'Game', value: 'game' },
          { title: 'AI', value: 'ai' },
        ],
        layout: 'radio',
      },
      initialValue: 'web',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Karya unggulan?',
      type: 'boolean',
      description: 'Unggulan tampil besar di atas; sisanya masuk arsip dengan filter.',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Urutan tampil',
      type: 'number',
      description: 'Angka kecil tampil lebih dulu.',
      initialValue: 99,
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'yearLabel',
      title: 'Label tahun / konteks',
      type: 'string',
      description: 'Contoh: 2026, PKL, Proyek Akhir SMK, Tim 3 Orang.',
    }),
    defineField({
      name: 'statusLabel',
      title: 'Label status / peran singkat',
      type: 'string',
      description: 'Contoh: Game Director, Solo, Ketua Project + Backend.',
    }),
    defineField({
      name: 'summary',
      title: 'Ringkasan (tampil di kartu)',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(320),
    }),
    defineField({ name: 'problem', title: 'Case study: Masalahnya', type: 'text', rows: 4 }),
    defineField({ name: 'role', title: 'Case study: Peranku', type: 'text', rows: 4 }),
    defineField({ name: 'process', title: 'Case study: Prosesnya', type: 'text', rows: 5 }),
    defineField({ name: 'result', title: 'Case study: Hasilnya', type: 'text', rows: 4 }),
    defineField({
      name: 'technologies',
      title: 'Teknologi',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'link',
      title: 'Link proyek (bila ada)',
      type: 'url',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'linkLabel',
      title: 'Teks tombol link',
      type: 'string',
      description: 'Contoh: Mainkan di itch.io',
    }),
    defineField({
      name: 'downloadFile',
      title: 'File unduhan (APK/ZIP)',
      type: 'file',
      options: { accept: '.apk,.zip' },
      description:
        'Upload APK di sini. File disimpan sebagai aset Sanity, jadi tombol unduh di website tidak menampilkan link Google Drive/GitHub. Perlu untuk APK di atas batas 25 MiB Cloudflare Pages.',
    }),
    defineField({ name: 'downloadLabel', title: 'Teks tombol unduh', type: 'string', description: 'Contoh: Unduh APK v6.2 (26 MB)' }),
    defineField({ name: 'downloadSizeLabel', title: 'Label ukuran unduhan', type: 'string', description: 'Contoh: APK universal · 26 MB' }),
    defineField({ name: 'downloadNote', title: 'Catatan unduhan/instalasi', type: 'text', rows: 3 }),
    defineField({
      name: 'coverImage',
      title: 'Gambar cover',
      type: 'image',
      options: { hotspot: true },
      description:
        'Screenshot asli proyek. Bila kosong, website menampilkan ilustrasi generatif per kategori.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Teks alternatif',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Galeri screenshot',
      type: 'array',
      description:
        'Screenshot atau GIF gameplay tambahan. Tampil sebagai galeri di halaman detail proyek; GIF tetap beranimasi. Bila kosong, galeri tidak ditampilkan.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Teks alternatif',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Keterangan gambar',
              type: 'string',
              description: 'Contoh: Gameplay co-op, Panel owner',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'accent',
      title: 'Warna aksen cover (hex)',
      type: 'string',
      description: 'Contoh: #4ade80 — dipakai ilustrasi generatif bila belum ada cover.',
      initialValue: '#4ade80',
      validation: (rule) =>
        rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
          name: 'warna hex',
          invert: false,
        }),
    }),
    defineField({ name: 'titleEn', title: 'Judul proyek (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'yearLabelEn', title: 'Label periode (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'statusLabelEn', title: 'Label status (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'summaryEn', title: 'Ringkasan (Inggris, opsional)', type: 'text', rows: 3, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'problemEn', title: 'Case study: Masalahnya (Inggris, opsional)', type: 'text', rows: 4, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'roleEn', title: 'Case study: Peranku (Inggris, opsional)', type: 'text', rows: 4, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'processEn', title: 'Case study: Prosesnya (Inggris, opsional)', type: 'text', rows: 5, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'resultEn', title: 'Case study: Hasilnya (Inggris, opsional)', type: 'text', rows: 4, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'downloadLabelEn', title: 'Teks tombol unduh (Inggris, opsional)', type: 'string' }),
    defineField({ name: 'downloadNoteEn', title: 'Catatan unduhan (Inggris, opsional)', type: 'text', rows: 3 }),
    defineField({ name: 'linkLabelEn', title: 'Teks tombol link (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
  ],
  orderings: [
    {
      title: 'Urutan tampil',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      featured: 'featured',
      media: 'coverImage',
    },
    prepare({ title, category, featured, media }) {
      return {
        title,
        subtitle: `${featured ? '★ Unggulan · ' : ''}${category ?? ''}`,
        media,
      };
    },
  },
});
