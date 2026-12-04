import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

export const TOPICS = [
  { label: 'General question', value: 'general' },
  { label: 'Sponsorship', value: 'sponsorship' },
  { label: 'Volunteering', value: 'volunteer' },
  { label: 'Press & media', value: 'press' },
  { label: 'Film / TV submissions', value: 'submissions' },
]

export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  labels: { singular: 'Message', plural: 'Inbox (Contact messages)' },
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'email', 'topic', 'status', 'createdAt'],
    description: 'Messages sent from the Contact page. Mark them as handled when you have replied.',
  },
  defaultSort: '-createdAt',
  access: {
    // Visitors never write here directly. The Contact page saves messages through the server.
    create: () => false,
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'topic', type: 'select', defaultValue: 'general', options: TOPICS },
    { name: 'message', type: 'textarea', required: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'Handled', value: 'handled' },
      ],
    },
  ],
}
