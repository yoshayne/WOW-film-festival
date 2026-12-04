import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

export const GENRES = [
  { label: 'Comedy', value: 'comedy' },
  { label: 'Drama', value: 'drama' },
  { label: 'Either / not sure', value: 'either' },
]

export const MonologueEntries: CollectionConfig = {
  slug: 'monologue-entries',
  labels: { singular: 'Monologue Slam entry', plural: 'Monologue Slam entries' },
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'genre', 'email', 'status', 'createdAt'],
    description: 'Signups from the Monologue Slam page. Open the links to watch the self-tape and see the headshot and résumé. Change the status as you review.',
  },
  defaultSort: '-createdAt',
  access: {
    // Visitors never write here directly. The signup page saves entries through the server.
    create: () => false,
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
        { name: 'phone', type: 'text', admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'city', type: 'text', admin: { width: '50%' } },
        { name: 'genre', type: 'select', defaultValue: 'either', options: GENRES, admin: { width: '50%' } },
      ],
    },
    { name: 'tapeUrl', type: 'text', required: true, label: 'Self-tape link', admin: { description: 'Click to open and watch.' } },
    { name: 'headshotUrl', type: 'text', required: true, label: 'Headshot link' },
    { name: 'resumeUrl', type: 'text', label: 'Résumé link' },
    { name: 'bio', type: 'textarea', label: 'Brief bio' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'Shortlisted', value: 'shortlisted' },
        { label: 'Selected to perform', value: 'selected' },
        { label: 'Not selected', value: 'declined' },
      ],
    },
    { name: 'notes', type: 'textarea', label: 'Staff notes', admin: { position: 'sidebar', description: 'Only staff can see this.' } },
  ],
}
