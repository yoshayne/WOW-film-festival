import type { CollectionConfig, FieldAccess } from 'payload'
import { isAdmin, isLoggedIn } from '../access'

const adminOnlyField: FieldAccess = ({ req: { user } }) => Boolean((user as any)?.roles?.includes('admin'))

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email', group: 'Settings' },
  auth: true,
  access: {
    read: isLoggedIn,
    create: isAdmin,
    update: ({ req: { user }, id }) =>
      Boolean(user && ((user as any).roles?.includes('admin') || user.id === id)),
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['editor'],
      options: [
        { label: 'Admin (can manage staff accounts)', value: 'admin' },
        { label: 'Editor (can edit content and images)', value: 'editor' },
      ],
      access: {
        // Only admins can change who is an admin
        update: adminOnlyField,
        create: ({ req: { user } }) => !user || Boolean((user as any).roles?.includes('admin')),
      },
    },
  ],
}
