import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

const slugify = (v: string) =>
  v.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const Guests: CollectionConfig = {
  slug: 'guests',
  admin: {
    livePreview: { url: ({ data }) => `/guests/${data?.slug || ''}`, openByDefault: true },
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'title', 'featured', 'year'],
  },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'title', type: 'text', label: 'Role / title', admin: { description: 'e.g. Director, Actor, Producer' } },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'bio', type: 'richText' },
    { name: 'year', type: 'number', defaultValue: 2027, admin: { description: 'Festival year this guest appears in.' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { description: 'Show on the home page (up to 3 spots; guests picked in Home Page → Featured guests come first).' } },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Created automatically from the name.' },
      hooks: {
        beforeValidate: [
          ({ value, data }) => (value ? slugify(String(value)) : slugify(String(data?.name ?? ''))),
        ],
      },
    },
  ],
}
