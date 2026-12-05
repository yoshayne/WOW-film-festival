import type { Block, CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'
import { linkFields } from '../fields/link'

const slugify = (v: string) =>
  v.toLowerCase().trim().replace(/[^a-z0-9/]+/g, '-').replace(/(^-|-$)/g, '')

const TextBlock: Block = {
  slug: 'text',
  labels: { singular: 'Text', plural: 'Text sections' },
  fields: [{ name: 'content', type: 'richText', required: true }],
}

const ImageBlock: Block = {
  slug: 'image',
  labels: { singular: 'Image', plural: 'Images' },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text' },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'wide',
      options: [
        { label: 'Narrow', value: 'narrow' },
        { label: 'Wide', value: 'wide' },
        { label: 'Full width', value: 'full' },
      ],
    },
  ],
}

const ImageTextBlock: Block = {
  slug: 'imageText',
  labels: { singular: 'Image + text', plural: 'Image + text sections' },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'heading', type: 'text' },
    { name: 'content', type: 'richText' },
    {
      name: 'imageSide',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Image on left', value: 'left' },
        { label: 'Image on right', value: 'right' },
      ],
    },
    ...linkFields(),
  ],
}

const GuestGridBlock: Block = {
  slug: 'guestGrid',
  labels: { singular: 'Guest grid', plural: 'Guest grids' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Guests' },
    {
      name: 'guests',
      type: 'relationship',
      relationTo: 'guests',
      hasMany: true,
      admin: { description: 'Leave empty to show every guest.' },
    },
  ],
}

const CtaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    ...linkFields(),
  ],
}

const TeamGridBlock: Block = {
  slug: 'teamGrid',
  labels: { singular: 'Team photos', plural: 'Team photo grids' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Meet the team' },
    { name: 'intro', type: 'textarea', admin: { description: 'Optional line under the heading.' } },
    {
      name: 'members',
      type: 'array',
      minRows: 1,
      labels: { singular: 'Team member', plural: 'Team members' },
      admin: { description: 'Add, remove and drag to reorder. Click "Choose from existing" or "Create new" to add each photo.' },
      fields: [
        { name: 'photo', type: 'upload', relationTo: 'media', admin: { description: 'Square-ish headshots work best. Leave empty to show a placeholder.' } },
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text', admin: { description: 'e.g. Festival Director' } },
      ],
    },
  ],
}

const CardGridBlock: Block = {
  slug: 'cardGrid',
  labels: { singular: 'Card grid', plural: 'Card grids' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'cards',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'tag', type: 'text', admin: { description: 'Optional small label above the title, e.g. Competitions.' } },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', admin: { description: 'Press Enter twice for a new paragraph.' } },
        { name: 'label', type: 'text', label: 'Button text' },
        { name: 'url', type: 'text', label: 'Button link', admin: { description: 'Use /contact for a page on this site, or a full https:// address.' } },
      ],
    },
  ],
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: {
      url: ({ data }) => `${process.env.NEXT_PUBLIC_SERVER_URL || ''}/preview?id=${data?.id ?? ''}`,
      openByDefault: true,
    },
    description: 'Create new pages here. Add sections, then publish. Add the page to the menu in Site Settings.',
  },
  versions: { drafts: { autosave: { interval: 400 } } },
  access: {
    read: ({ req: { user } }) => (user ? true : { _status: { equals: 'published' } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Web address, e.g. "about" becomes /about' },
      hooks: { beforeValidate: [({ value }) => (value ? slugify(String(value)) : value)] },
    },
    { name: 'intro', type: 'textarea', admin: { description: 'Optional short line shown under the title.' } },
    {
      name: 'sections',
      type: 'blocks',
      blocks: [TextBlock, ImageBlock, ImageTextBlock, CardGridBlock, TeamGridBlock, GuestGridBlock, CtaBlock],
    },
  ],
}
