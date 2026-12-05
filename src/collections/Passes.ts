import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

export const Passes: CollectionConfig = {
  slug: 'passes',
  labels: { singular: 'Pass', plural: 'Passes' },
  admin: {
    livePreview: { url: '/passes', openByDefault: true },
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'price', 'status', 'sortOrder', 'published'],
    description: 'Festival pass types shown on the Passes page. Buttons link to your ticket page (set in Site Settings) unless a pass has its own link.',
  },
  defaultSort: 'sortOrder',
  access: {
    read: ({ req: { user } }) => (user ? true : { published: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', required: true, admin: { description: 'e.g. All-Access Pass, Day Pass, Student Pass' } },
    {
      type: 'row',
      fields: [
        { name: 'price', type: 'text', required: true, admin: { width: '50%', description: 'Type it exactly as it should show, e.g. $125 or Free' } },
        { name: 'priceNote', type: 'text', admin: { width: '50%', description: 'Small text under the price, e.g. per person' } },
      ],
    },
    { name: 'description', type: 'textarea', admin: { description: 'One or two sentences about who this pass is for.' } },
    {
      name: 'features',
      type: 'array',
      label: "What's included",
      admin: { description: 'One line per benefit. They show as a checklist.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'available',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Sold out', value: 'soldout' },
        { label: 'Coming soon', value: 'soon' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'highlighted', type: 'checkbox', label: 'Highlight this pass', defaultValue: false, admin: { width: '50%', description: 'Gives the card a glowing outline.' } },
        { name: 'badge', type: 'text', admin: { width: '50%', description: 'Small label on the card, e.g. Most popular or Best value' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'buttonLabel', type: 'text', defaultValue: 'Get this pass', admin: { width: '50%' } },
        { name: 'buttonUrl', type: 'text', admin: { width: '50%', description: 'Optional. Leave empty to use the main ticket link from Site Settings.' } },
      ],
    },
    { name: 'sortOrder', type: 'number', defaultValue: 100, admin: { position: 'sidebar', description: 'Smaller numbers appear first.' } },
    { name: 'year', type: 'number', defaultValue: 2027, admin: { position: 'sidebar', description: 'Shown when this matches the Festival year in Site Settings.' } },
    { name: 'published', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
}
