import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '../access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: { group: 'Settings', livePreview: { url: '/', openByDefault: true } },
  access: { read: () => true, update: isLoggedIn },
  fields: [
    {
      name: 'ticketUrl',
      type: 'text',
      label: 'Tickets / passes link',
      admin: { description: 'Where "Get Your Passes" and the buttons on the Passes page go (e.g. your Eventbrite page). Leave empty to open the Passes page.' },
    },
    {
      type: 'collapsible',
      label: 'Passes page text',
      fields: [
        { name: 'passesIntro', type: 'textarea', defaultValue: 'Choose the pass that fits how you want to experience the festival.' },
        { name: 'passesNote', type: 'textarea', admin: { description: 'Optional small print under the passes, e.g. refund policy or group discounts. Press Enter for a new line.' } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Film submissions',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'submissionsUrl',
          type: 'text',
          label: 'Submission link (when open)',
          admin: { description: 'Leave EMPTY while submissions are "opening soon" (the page shows the notify form). Paste your FilmFreeway link here and the page switches to the "Submissions open" poster, the deadlines and a Submit button.' },
        },
        {
          name: 'submissionsOpenDate',
          type: 'date',
          label: 'Opens on (optional)',
          admin: {
            date: { pickerAppearance: 'dayOnly', displayFormat: 'MMM d, yyyy' },
            description: 'Optional. Paste the link now and set the day submissions open (e.g. Dec 15). Until that day the page keeps showing "opening soon"; then it switches by itself. Leave empty to open as soon as a link is saved.',
          },
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Monologue Slam',
      admin: { initCollapsed: true },
      fields: [
        { name: 'monologueOpen', type: 'checkbox', label: 'Signups are open', defaultValue: true, admin: { description: 'Untick to close signups. The page then says entries are closed.' } },
      ],
    },
    { name: 'appliedPatches', type: 'text', admin: { hidden: true } },
    { name: 'contentSeeded', type: 'checkbox', defaultValue: false, admin: { hidden: true } },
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
    { name: 'footerTagline', type: 'textarea', defaultValue: 'A creative community\nfor film and television', admin: { description: 'Press Enter to start a new line.' } },
    {
      name: 'social',
      type: 'group',
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'facebook', type: 'text' },
        { name: 'youtube', type: 'text' },
        { name: 'tiktok', type: 'text' },
        { name: 'linkedin', type: 'text' },
      ],
    },
  ],
}
