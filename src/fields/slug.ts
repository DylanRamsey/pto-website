import type { Field } from 'payload'

export const slugify = (input: string) =>
  input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/** Unique URL slug, generated from `fromField` (default `title`) when left blank. */
export const slugField = (fromField = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'The web address for this item. Leave blank to make one from the title.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (value) return slugify(String(value))
        const source = data?.[fromField]
        return typeof source === 'string' ? slugify(source) : value
      },
    ],
  },
})
