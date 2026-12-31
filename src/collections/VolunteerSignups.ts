import type { CollectionConfig } from 'payload'
import { isBoardOrAdmin } from '@/access'

// Submissions from the homepage "Get Involved!" form. Parent contact details
// only: never add fields for student names, grades or photos.
export const VolunteerSignups: CollectionConfig = {
  slug: 'volunteer-signups',
  labels: { singular: 'Volunteer Signup', plural: 'Volunteer Signups' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['firstName', 'lastName', 'email', 'teacherName', 'followedUp', 'createdAt'],
    group: 'Inbox',
    description: 'Parents who filled in "Get Involved!". Visible to board members and admins only.',
  },
  access: {
    // The public form posts through /api/forms/volunteer, not the REST API.
    create: isBoardOrAdmin,
    read: isBoardOrAdmin,
    update: isBoardOrAdmin,
    delete: isBoardOrAdmin,
  },
  defaultSort: '-createdAt',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'firstName', label: 'First name', type: 'text', required: true },
        { name: 'lastName', label: 'Last name', type: 'text', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', required: true },
        { name: 'phone', type: 'text' },
      ],
    },
    { name: 'teacherName', label: "Child's teacher", type: 'text' },
    { name: 'comments', label: 'Comments / questions', type: 'textarea' },
    {
      name: 'followedUp',
      label: 'Followed up',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Tick once someone on the board has reached out.' },
    },
  ],
  timestamps: true,
}
