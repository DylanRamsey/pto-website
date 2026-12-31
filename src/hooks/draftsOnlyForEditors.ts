import type { CollectionBeforeChangeHook } from 'payload'
import { hasRole } from '@/access'

/**
 * Editors can write but not publish: anything they create or save goes back
 * to draft until a board member or admin publishes it. Requests without a
 * user (seed scripts, server code using the Local API) are left alone.
 */
export const draftsOnlyForEditors: CollectionBeforeChangeHook = ({ data, req }) => {
  if (req.user && !hasRole(req.user, 'admin', 'board')) {
    return { ...data, status: 'draft' }
  }
  return data
}
