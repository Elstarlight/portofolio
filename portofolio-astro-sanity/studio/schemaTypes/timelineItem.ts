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
  ],
  orderings: [
    { title: 'Urutan tampil', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'period' },
  },
});
