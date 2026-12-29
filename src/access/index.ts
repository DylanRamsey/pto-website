import type { Access, FieldAccess, PayloadRequest } from 'payload'

// Roles, most to least powerful. See the handoff doc's "Admin roles" table:
//   admin:  everything, including users, globals and deleting content
//   board:  create, edit and publish all content; edit globals; no user management
//   editor: create and edit news, events and volunteer posts; drafts only; no deletes
export const ROLES = ['admin', 'board', 'editor'] as const
export type Role = (typeof ROLES)[number]

type MaybeUser = PayloadRequest['user']

export const hasRole = (user: MaybeUser, ...roles: Role[]): boolean =>
  Boolean(user && 'role' in user && roles.includes(user.role as Role))

export const isLoggedIn: Access = ({ req }) => Boolean(req.user)

export const isAdmin: Access = ({ req }) => hasRole(req.user, 'admin')

export const isBoardOrAdmin: Access = ({ req }) => hasRole(req.user, 'admin', 'board')

// Admins see every user; everyone else only their own account.
export const isAdminOrSelf: Access = ({ req }) => {
  if (hasRole(req.user, 'admin')) return true
  if (req.user) return { id: { equals: req.user.id } }
  return false
}

export const isAdminField: FieldAccess = ({ req }) => hasRole(req.user, 'admin')
