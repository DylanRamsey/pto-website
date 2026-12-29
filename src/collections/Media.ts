import type { CollectionConfig } from 'payload'
import { isBoardOrAdmin, isLoggedIn } from '@/access'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Admin',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isBoardOrAdmin,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description:
          'Describe the image for screen readers, e.g. "Parents serving food at the fall festival". Do not name students.',
      },
    },
  ],
  upload: true,
}
