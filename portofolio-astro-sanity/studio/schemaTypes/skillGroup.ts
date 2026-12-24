import { defineField, defineType } from 'sanity';

export const skillGroup = defineType({
  name: 'skillGroup',
  title: 'Grup Skill',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nama grup',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi singkat',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'skills',
      title: 'Skill / tools',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      description: 'Skill ini juga otomatis masuk marquee berjalan di bawah hero.',
      validation: (rule) => rule.min(1),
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
    select: { title: 'title', skills: 'skills' },
    prepare({ title, skills }) {
      return {
        title,
        subtitle: Array.isArray(skills) ? skills.join(', ') : '',
      };
    },
  },
});
