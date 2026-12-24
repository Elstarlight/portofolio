import { defineField, defineType } from 'sanity';

export const timelineItem = defineType({
  name: 'timelineItem',
  title: 'Timeline Perjalanan',
  type: 'document',
  fields: [
    defineField({
      name: 'period',
      title: 'Periode',
      type: 'string',
      description: 'Contoh: 2023, Proyek Akhir SMK, Sekarang.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Judul momen',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Cerita singkat',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'order',
      title: 'Urutan tampil',
      type: 'number',
      description: 'Urut dari yang paling lama ke paling baru.',
      initialValue: 99,
      validation: (rule) => rule.min(0),
    }),
    defineField({ name: 'periodEn', title: 'Label periode (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'titleEn', title: 'Judul (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'descriptionEn', title: 'Deskripsi (Inggris, opsional)', type: 'text', rows: 3, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
  ],
  orderings: [
    { title: 'Urutan tampil', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'period' },
  },
});
