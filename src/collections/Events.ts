import type { CollectionConfig } from 'payload'
import { isBoardOrAdmin, isLoggedIn } from '@/access'
import { slugField } from '@/fields/slug'
import { statusField } from '@/fields/status'
import { draftsOnlyForEditors } from '@/hooks/draftsOnlyForEditors'

// Adding an option later needs a migration: Postgres stores selects as enums.
export const EVENT_CATEGORIES = [
  { label: 'Fundraiser', value: 'fundraiser' },
  { label: 'Meeting', value: 'meeting' },
  { label: 'Family Night', value: 'family-night' },
  { label: 'Spirit Day', value: 'spirit-day' },
  { label: 'Teacher Appreciation', value: 'teacher-appreciation' },
  { label: 'No School', value: 'no-school' },
  { label: 'Other', value: 'other' },
] as const

export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'category', 'status'],
    group: 'Content',
    description: 'PTO events. Published events show on the homepage and calendar.',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isBoardOrAdmin,
  },
  hooks: {
    beforeChange: [draftsOnlyForEditors],
  },
  defaultSort: '-date',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'e.g. "Spirit Night: Culver\'s" or "Trunk-or-Treat"' },
    },
    {
      name: 'calendarLabel',
      label: 'Calendar label',
      type: 'text',
      maxLength: 24,
      admin: {
        description:
          'Optional short name for the small calendar squares, e.g. "Spirit Night". Uses the title when blank.',
      },
    },
    slugField(),
    {
      name: 'headerImage',
      label: 'Header image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Wide photo or flyer for the event card (landscape works best). No identifiable students without permission.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'date',
          type: 'date',
          required: true,
          index: true,
          admin: {
            width: '34%',
            date: { pickerAppearance: 'dayOnly', displayFormat: 'MMM d, yyyy' },
          },
        },
        {
          name: 'startTime',
          label: 'Start time',
          type: 'text',
          admin: { width: '33%', placeholder: '6:00pm' },
        },
        {
          name: 'endTime',
          label: 'End time',
          type: 'text',
          admin: { width: '33%', placeholder: '8:00pm' },
        },
      ],
    },
    {
      name: 'location',
      type: 'text',
      admin: { description: 'Where it happens, e.g. "School cafeteria" or a restaurant address.' },
    },
    {
      name: 'description',
      type: 'richText',
      admin: { description: 'Details parents need: what to bring, who it is for, how it helps.' },
    },
    {
      name: 'volunteerLink',
      label: 'Volunteer sign-up link',
      type: 'text',
      admin: {
        description: 'Optional SignUpGenius (or similar) link if this event needs volunteers.',
        placeholder: 'https://www.signupgenius.com/…',
      },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'other',
      options: [...EVENT_CATEGORIES],
      admin: { position: 'sidebar' },
    },
    statusField,
  ],
  timestamps: true,
}
