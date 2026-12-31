import type { CollectionConfig } from 'payload'
import { isBoardOrAdmin } from '@/access'

export const Sponsors: CollectionConfig = {
  slug: 'sponsors',
  labels: { singular: 'Business Partner', plural: 'Business Partners' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'tier', 'active'],
    group: 'Content',
    description:
      'Local businesses that support the PTO. Pick the homepage "Featured Business Partner" under Homepage.',
  },
  access: {
    read: () => true,
    create: isBoardOrAdmin,
    update: isBoardOrAdmin,
    delete: isBoardOrAdmin,
  },
  defaultSort: 'name',
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Logo or storefront photo. Square-ish images fit the homepage card best.' },
    },
    {
      name: 'website',
      type: 'text',
      admin: { placeholder: 'https://…', description: 'Where clicking the partner card goes.' },
    },
    {
      name: 'tier',
      type: 'select',
      defaultValue: 'community',
      // Adding a tier later needs a migration (Postgres enum).
      options: [
        { label: 'Gold', value: 'gold' },
        { label: 'Silver', value: 'silver' },
        { label: 'Bronze', value: 'bronze' },
        { label: 'Community', value: 'community' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Untick when a sponsorship ends to hide the partner from the site.',
      },
    },
  ],
  timestamps: true,
}
