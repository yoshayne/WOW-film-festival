import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '../access'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  admin: { group: 'Content', description: 'Everything on the home page can be changed here.', livePreview: { url: '/', openByDefault: true } },
  access: { read: () => true, update: isLoggedIn },
  fields: [
    {
      type: 'collapsible',
      label: 'Sharing (link preview on Facebook, iMessage, WhatsApp…)',
      admin: { initCollapsed: true },
      fields: [
        { name: 'shareImage', type: 'upload', relationTo: 'media', admin: { description: 'The picture shown when someone shares the home page link. 1200 × 630 pixels works best. Leave empty to use the default.' } },
        { name: 'shareDescription', type: 'textarea', admin: { description: 'Optional. The short line shown with it. Leave empty to use the tagline.' } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Hero (top section)',
      admin: { initCollapsed: false },
      fields: [
        { name: 'heroImage', type: 'upload', relationTo: 'media', admin: { description: 'Background image. Leave empty to use the default camera image.' } },
        { name: 'eyebrow', type: 'text', defaultValue: 'TV & Film' },
        { name: 'festivalWord', type: 'text', defaultValue: 'Festival' },
        { name: 'cityYear', type: 'text', defaultValue: 'Columbia, SC 2027' },
        { name: 'dates', type: 'text', defaultValue: 'Apr 22 – 25, 2027' },
        { name: 'location', type: 'text', defaultValue: 'Columbia, South Carolina' },
        { name: 'tagline', type: 'text', defaultValue: 'A celebration of film, television and creative storytelling.' },
        { name: 'primaryButtonLabel', type: 'text', defaultValue: 'Get your passes', admin: { description: 'Links to the Tickets / passes link in Site Settings.' } },
        { name: 'secondaryButtonLabel', type: 'text', defaultValue: 'View schedule' },
        { name: 'secondaryButtonUrl', type: 'text', defaultValue: '/schedule' },
      ],
    },
    {
      name: 'categories',
      type: 'array',
      label: 'Category strip',
      admin: { description: 'The row of icons under the hero. Leave empty for the default four.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'film',
          options: [
            { label: 'Film clapper', value: 'film' },
            { label: 'People', value: 'panels' },
            { label: 'Graduation cap', value: 'workshops' },
            { label: 'Trophy', value: 'competitions' },
          ],
        },
        { name: 'url', type: 'text', admin: { description: 'Optional. Leave empty to open the Schedule filtered to this category.' } },
        { name: 'highlighted', type: 'checkbox', defaultValue: false, admin: { description: 'Show with a glowing outline.' } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Film submissions banner',
      admin: { initCollapsed: true },
      fields: [
        { name: 'showSubmissionsBanner', type: 'checkbox', label: 'Show the banner', defaultValue: true, admin: { description: 'A band under the top picture that leads to the Film Submissions page. It changes by itself when submissions open (see Site Settings → Film submissions).' } },
        { name: 'bannerSoonText', type: 'text', label: 'Text while "opening soon"', admin: { description: 'Leave empty for: Film submissions are opening soon.' } },
        { name: 'bannerOpenText', type: 'text', label: 'Text when submissions are open', admin: { description: 'Leave empty for: Submissions are open! The deadline dates then fade in after it by themselves, and drop off once they have passed.' } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Featured guests',
      fields: [
        { name: 'guestsHeading', type: 'text', defaultValue: 'Featured Guests' },
        { name: 'guestsText', type: 'text', defaultValue: 'Actors, producers, directors and industry leaders.' },
        { name: 'guestsButtonLabel', type: 'text', defaultValue: 'Meet the guests' },
        { name: 'featuredGuests', type: 'relationship', relationTo: 'guests', hasMany: true, maxRows: 3, admin: { description: 'Pick up to 3 guests, in order.' } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Sponsors strip',
      fields: [
        { name: 'showSponsors', type: 'checkbox', defaultValue: true, admin: { description: 'Shows a row of sponsor logos at the bottom of the home page. It stays hidden until you add sponsors.' } },
        { name: 'sponsorsHeading', type: 'text', defaultValue: 'Our Sponsors & Partners' },
        { name: 'sponsorsMonochrome', type: 'checkbox', label: 'Show logos as small white silhouettes', defaultValue: true, admin: { hidden: true, description: 'A quiet, uniform look. Works best with PNG/SVG logos that have a transparent background. Untick to show full-colour logos on light tiles.' } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Experience Columbia band',
      fields: [
        { name: 'columbiaImage', type: 'upload', relationTo: 'media', admin: { description: 'Leave empty to use the default skyline.' } },
        { name: 'columbiaHeading', type: 'text', defaultValue: 'Experience Columbia' },
        { name: 'columbiaText', type: 'text', defaultValue: 'Hotels, dining, and local attractions during the festival.' },
        { name: 'columbiaButtonLabel', type: 'text', defaultValue: 'Explore Columbia' },
        { name: 'columbiaButtonUrl', type: 'text', defaultValue: '/experience-columbia' },
      ],
    },
  ],
}
