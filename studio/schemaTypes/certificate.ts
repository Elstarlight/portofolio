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
      name: 'gallery',
      title: 'Galeri dokumen tambahan',
      type: 'array',
      description:
        'Dokumen lain yang menyertai sertifikat ini, misalnya dokumen akhir atau graduation letter. Gambar utama tetap dari field Gambar sertifikat di atas; semua gambar bisa dilihat bergantian di website.',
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
              title: 'Keterangan dokumen',
              type: 'string',
              description: 'Contoh: Dokumen Akhir, Graduation Letter',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Urutan tampil',
      type: 'number',
      initialValue: 99,
      validation: (rule) => rule.min(0),
    }),
    defineField({ name: 'titleEn', title: 'Nama sertifikat / penghargaan (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'issuerEn', title: 'Penerbit / penyelenggara (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'descriptionEn', title: 'Deskripsi singkat (Inggris, opsional)', type: 'text', rows: 3, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
  ],
  orderings: [
    { title: 'Urutan tampil', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'issuer', media: 'image' },
  },
});
