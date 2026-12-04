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
      name: 'festivalYear',
      type: 'number',
      defaultValue: 2027,
      admin: { description: 'The year shown on the Sponsors page. Change it each year to start a fresh sponsor list (old sponsors stay saved).' },
    },
    {
      name: 'sponsorInquiryUrl',
      type: 'text',
      label: 'Become-a-sponsor link',
      admin: { description: 'Where the "Become a sponsor" button goes (e.g. /contact or an email link like mailto:sponsors@example.com). Defaults to the Contact page, set to Sponsorship.' },
    },
    {
      type: 'collapsible',
      label: 'Contact details (shown on the Contact page)',
      fields: [
        { name: 'contactEmail', type: 'email' },
        { name: 'contactPhone', type: 'text' },
        { name: 'contactAddress', type: 'textarea', admin: { description: 'Press Enter for a new line.' } },
        { name: 'contactIntro', type: 'textarea', defaultValue: 'Questions about the festival, sponsorship, volunteering or submissions? Send us a message and the WSO team will get back to you.' },
      ],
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
