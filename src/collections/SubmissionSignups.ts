import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

export const PROJECT_TYPES = [
  { label: 'Short film', value: 'short' },
  { label: 'Feature film', value: 'feature' },
  { label: 'TV pilot or series', value: 'tv' },
  { label: 'Documentary', value: 'doc' },
  { label: 'Not sure yet', value: 'unsure' },
]

export const SubmissionSignups: CollectionConfig = {
  slug: 'submission-signups',
  labels: { singular: 'Submissions notify signup', plural: 'Film submissions: notify list' },
  admin: {
    useAsTitle: 'email',
    group: 'Content',
    defaultColumns: ['name', 'email', 'projectType', 'notified', 'createdAt'],
    description: 'People who asked to be told when film submissions open. Email them when you open submissions, then tick "Notified".',
  },
  defaultSort: '-createdAt',
  access: {
    // Visitors never write here directly. The page saves signups through the server.
    create: () => false,
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'projectType', type: 'select', defaultValue: 'unsure', options: PROJECT_TYPES, label: 'What they plan to submit' },
    { name: 'notified', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar', description: 'Tick once you have emailed them.' } },
  ],
}
