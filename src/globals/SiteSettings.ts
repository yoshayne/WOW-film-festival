import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '../access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: { group: 'Settings' },
  access: { read: () => true, update: isLoggedIn },
  fields: [
    {
      name: 'ticketUrl',
      type: 'text',
      label: 'Tickets / passes link',
      admin: { description: 'Where "Get Your Passes" goes (e.g. your Eventbrite page).' },
    },
    {
      name: 'navLinks',
      type: 'array',
      label: 'Menu',
      admin: { description: 'Leave empty to use the default menu. Add a sub-menu with "Dropdown items".' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', admin: { description: 'e.g. /schedule. Leave empty if this item only opens a dropdown.' } },
        {
          name: 'children',
          type: 'array',
          label: 'Dropdown items',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    { name: 'footerTagline', type: 'textarea', defaultValue: 'A creative community\nfor film, theatre and culture', admin: { description: 'Press Enter to start a new line.' } },
    {
      name: 'social',
      type: 'group',
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'facebook', type: 'text' },
        { name: 'youtube', type: 'text' },
        { name: 'linkedin', type: 'text' },
      ],
    },
  ],
}
