import type { Field } from 'payload'

/**
 * Draft/published flag. This is NOT Payload's drafts system, so nothing
 * hides drafts automatically: every public query must filter
 * `status: { equals: 'published' }`.
 */
export const statusField: Field = {
  name: 'status',
  type: 'select',
  required: true,
  defaultValue: 'draft',
  index: true,
  options: [
    { label: 'Draft', value: 'draft' },
    { label: 'Published', value: 'published' },
  ],
  admin: {
    position: 'sidebar',
    description:
      'Only "Published" items appear on the website. Editors can save drafts; a board member publishes them.',
  },
}
