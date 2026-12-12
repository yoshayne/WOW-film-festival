import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

export const TIERS = [
  { label: 'Presenting Sponsor', value: 'presenting' },
  { label: 'Gold Sponsor', value: 'gold' },
  { label: 'Silver Sponsor', value: 'silver' },
  { label: 'Bronze Sponsor', value: 'bronze' },
  { label: 'Community Partners', value: 'community' },
  { label: 'Media Partner', value: 'media' },
]

export const Sponsors: CollectionConfig = {
  slug: 'sponsors',
  labels: { singular: 'Sponsor', plural: 'Sponsors' },
  admin: {
    livePreview: { url: '/sponsors', openByDefault: true },
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'tier', 'year', 'sortOrder', 'published'],
    description: 'Sponsor and partner logos. They appear on the Sponsors page and (optionally) on the home page.',
  },
  defaultSort: 'sortOrder',
  access: {
    read: ({ req: { user } }) => (user ? true : { published: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media', required: true, admin: { description: 'A PNG or SVG with a transparent background works best.' } },
    {
      name: 'logoIsLight',
      type: 'checkbox',
      label: 'Logo is white / light-coloured',
      defaultValue: false,
      admin: { description: 'Tick this if the logo is white or very light. It will be shown on a dark tile instead of a light one.' },
    },
    { name: 'websiteUrl', type: 'text', label: 'Website', admin: { description: 'Optional. The logo links here.' } },
    { name: 'tier', type: 'select', required: true, defaultValue: 'community', options: TIERS },
    { name: 'sortOrder', type: 'number', defaultValue: 100, admin: { description: 'Smaller numbers appear first within a tier.' } },
    { name: 'year', type: 'number', defaultValue: 2027, admin: { position: 'sidebar', description: 'Shown when this matches the Festival year in Site Settings.' } },
    { name: 'published', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
}
