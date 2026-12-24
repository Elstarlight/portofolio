import { defineField, defineType } from 'sanity';

export const certificate = defineType({
  name: 'certificate',
  title: 'Sertifikat',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nama sertifikat / penghargaan',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issuer',
      title: 'Penerbit / penyelenggara',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'yearLabel',
      title: 'Label tahun',
      type: 'string',
      description: 'Contoh: 2026',
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi singkat',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Gambar sertifikat',
      type: 'image',
      options: { hotspot: true },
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
      name: 'order',
      title: 'Urutan tampil',
      type: 'number',
      initialValue: 99,
      validation: (rule) => rule.min(0),
    }),
  ],
  orderings: [
    { title: 'Urutan tampil', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'issuer', media: 'image' },
  },
});
