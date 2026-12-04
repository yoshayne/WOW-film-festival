import type { Field } from 'payload'

export const linkFields = (opts: { label?: string } = {}): Field[] => [
  { name: 'label', type: 'text', label: opts.label ?? 'Button text' },
  {
    name: 'url',
    type: 'text',
    label: 'Link',
    admin: { description: 'Use /schedule for a page on this site, or a full https:// address.' },
  },
]
