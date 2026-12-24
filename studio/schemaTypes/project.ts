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
