import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

export const CATEGORY_OPTIONS = [
  { label: 'Film Screenings', value: 'film' },
  { label: 'Panels', value: 'panels' },
  { label: 'Workshops', value: 'workshops' },
  { label: 'Competitions', value: 'competitions' },
]

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Schedule / Events' },
  admin: {
    livePreview: { url: '/schedule', openByDefault: true },
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'category', 'startAt', 'location', 'published'],
    description: 'Screenings, panels, workshops and more. They appear on the Schedule page, sorted by date and time.',
  },
  defaultSort: 'startAt',
  access: {
    read: ({ req: { user } }) => (user ? true : { published: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'category', type: 'select', required: true, defaultValue: 'film', options: CATEGORY_OPTIONS },
    {
      type: 'row',
      fields: [
        { name: 'startAt', label: 'Starts', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayAndTime' }, width: '50%' } },
        { name: 'endAt', label: 'Ends', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' }, width: '50%' } },
      ],
    },
    { name: 'location', type: 'text', admin: { description: 'Venue and room, e.g. "Columbia Museum of Art – Main Hall".' } },
    { name: 'description', type: 'textarea' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'guests', type: 'relationship', relationTo: 'guests', hasMany: true, admin: { description: 'Optional: guests taking part.' } },
    { name: 'year', type: 'number', defaultValue: 2027, admin: { position: 'sidebar' } },
    { name: 'published', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar', description: 'Untick to hide from the website.' } },
  ],
}
