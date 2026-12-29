import type { CollectionConfig } from 'payload'
import { ROLES, isAdmin, isAdminField, isAdminOrSelf } from '@/access'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Admin',
  },
  auth: true,
  access: {
    // Only admins manage accounts. Payload's create-first-user screen
    // bypasses this, so a fresh database can still get its first login.
    create: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      // The very first account on a fresh database becomes the admin.
      // Field-level access strips `role` for non-admins, and nobody is an
      // admin yet at that point, so without this the first user would be
      // stuck as an editor with no way to promote themselves.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        if (totalDocs === 0) return { ...data, role: 'admin' }
        return data
      },
    ],
  },
  fields: [
    // Email and password are added by `auth: true`.
    {
      name: 'name',
      type: 'text',
      admin: {
        description: 'Your full name, as other board members know you.',
      },
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      // Kept on the login token so access checks don't need a DB lookup.
      saveToJWT: true,
      options: ROLES.map((r) => ({ label: r[0].toUpperCase() + r.slice(1), value: r })),
      access: {
        create: isAdminField,
        update: isAdminField,
      },
      admin: {
        position: 'sidebar',
        description:
          'Admin: everything, including user accounts. Board: create, edit and publish all content. Editor: write news, events and volunteer posts as drafts for the board to publish.',
      },
    },
  ],
}
