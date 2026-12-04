import type { Access } from 'payload'

type RoleUser = { roles?: string[] | null } | null | undefined

export const isLoggedIn: Access = ({ req: { user } }) => Boolean(user)

export const isAdmin: Access = ({ req: { user } }) =>
  Boolean(user && (user as RoleUser)?.roles?.includes('admin'))
