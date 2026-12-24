import { defineField, defineType } from 'sanity';

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Link Sosial / Kontak',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Nama platform',
      type: 'string',
      description: 'Contoh: GitHub, LinkedIn, Instagram, itch.io, WhatsApp.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (rule) => rule.required().uri({ scheme: ['http', 'https'] }),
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
    select: { title: 'label', subtitle: 'url' },
  },
});
