import type { CollectionConfig } from 'payload'
import { isBoardOrAdmin } from '@/access'

// Emails from the homepage "Subscribe" box. Stored here until the PTO picks
// a newsletter tool; board members can copy them out from the list view.
export const NewsletterSignups: CollectionConfig = {
  slug: 'newsletter-signups',
  labels: { singular: 'Newsletter Signup', plural: 'Newsletter Signups' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'createdAt'],
    group: 'Inbox',
    description: 'People who subscribed on the website. Visible to board members and admins only.',
  },
  access: {
    // The public form posts through /api/forms/newsletter, not the REST API.
    create: isBoardOrAdmin,
    read: isBoardOrAdmin,
    update: isBoardOrAdmin,
    delete: isBoardOrAdmin,
  },
  fields: [{ name: 'email', type: 'email', required: true, unique: true }],
  timestamps: true,
}
