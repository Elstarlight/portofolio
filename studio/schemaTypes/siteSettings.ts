import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Pengaturan Situs & Profil',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nama lengkap',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headline',
      title: 'Headline utama',
      type: 'string',
      initialValue: 'Software Engineer',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'roles',
      title: 'Teks peran berputar di hero',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Satu peran per baris, tampil bergantian dengan efek mengetik.',
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline hero',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: 'about',
      title: 'Tentang saya',
      type: 'text',
      rows: 6,
    }),
    defineField({ name: 'location', title: 'Domisili', type: 'string' }),
    defineField({ name: 'education', title: 'Pendidikan', type: 'string' }),
    defineField({
      name: 'statusBadge',
      title: 'Badge status',
      type: 'string',
      description: 'Contoh: Terbuka untuk kolaborasi',
    }),
    defineField({
      name: 'statusDetail',
      title: 'Detail status',
      type: 'string',
      description: 'Contoh: PKL di PT Afresto Sistem Indonesia',
    }),
    defineField({
      name: 'email',
      title: 'Email kontak',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'cvFile',
      title: 'File CV (PDF)',
      type: 'file',
      description:
        'Upload CV terbaru dalam format PDF. Tombol "Unduh CV" di website hanya tampil bila file ini terisi.',
      options: { accept: '.pdf' },
    }),
    defineField({
      name: 'photo',
      title: 'Foto profil',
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
  ],
  preview: {
    select: { title: 'name', subtitle: 'statusDetail', media: 'photo' },
  },
});
