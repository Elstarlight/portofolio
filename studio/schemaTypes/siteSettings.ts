import { defineField, defineType } from 'sanity';
import { MarqueeSpeedInput } from '../components/MarqueeSpeedInput';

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
    defineField({
      name: 'marqueeSpeed',
      title: 'Kecepatan geser kartu (px/detik)',
      type: 'number',
      initialValue: 48,
      description:
        'Kecepatan baris kartu arsip proyek dan sertifikat yang bergeser sendiri di beranda. Geser slider-nya dan lihat pratinjaunya di bawah sebelum Publish. 48 = santai tapi kelihatan jalan, makin besar makin cepat. Kosong = memakai 48.',
      validation: (rule) => rule.min(10).max(120),
      components: { input: MarqueeSpeedInput },
    }),
    defineField({ name: 'headlineEn', title: 'Headline (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'rolesEn', title: 'Peran berputar (Inggris, opsional)', type: 'array', of: [{ type: 'string' }], description: 'Untuk halaman /en/. Kosong = memakai peran Indonesia.' }),
    defineField({ name: 'taglineEn', title: 'Tagline (Inggris, opsional)', type: 'text', rows: 3, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'aboutEn', title: 'Tentang saya (Inggris, opsional)', type: 'text', rows: 5, description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'locationEn', title: 'Domisili (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'educationEn', title: 'Pendidikan (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'statusBadgeEn', title: 'Badge status (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
    defineField({ name: 'statusDetailEn', title: 'Detail status (Inggris, opsional)', type: 'string', description: 'Untuk halaman /en/. Kosong = halaman Inggris memakai teks Indonesia.' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'statusDetail', media: 'photo' },
  },
});
