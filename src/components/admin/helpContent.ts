// Plain-language help for staff. Edit this file to change what the Help center says.

export type Topic = { id: string; title: string; summary: string; steps: string[]; tip?: string; go?: { label: string; href: string } }

export const TOPICS: Topic[] = [
  {
    id: 'home',
    title: 'Change the home page (text, images, buttons)',
    summary: 'Everything on the home page is edited in one place.',
    steps: [
      'In the left menu click "Home Page".',
      'Open a section (Hero, Featured guests, Sponsors strip, Experience Columbia) and change the text or pick a new image.',
      'To change the big background photo, click "Choose from existing" or "Create new" under Hero Image and upload a file.',
      'Click Save. The site on the right updates so you can check it.',
    ],
    tip: 'Leave an image empty to use the default one.',
    go: { label: 'Open Home Page', href: '/admin/globals/home-page' },
  },
  {
    id: 'pages',
    title: 'Create or edit a page',
    summary: 'Every page on the website is listed under Pages, including About, Get Involved, Schedule, Passes, Sponsors, Guests, Contact, Film Submissions and the Monologue Slam. Each is built from sections you can add, reorder and remove.',
    steps: [
      'Click "Pages" in the left menu, then "Create New" (or click an existing page to edit it).',
      'Type a Title and, if you like, an Intro line.',
      'Type the Slug. This is the web address: "tickets-info" becomes yoursite.com/tickets-info.',
      'Under Sections click "Add Section" and choose a type: Text, Image, Image + text, Card grid, Team photos, Guest grid or Call to action.',
      'Watch the preview on the right as you work. When it looks right, click "Publish changes".',
      'To show the page in the menu, add it in Site Settings → Menu links.',
    ],
    tip: 'Until you click Publish changes, visitors see nothing new. Your work is saved as a draft automatically. Pages like Schedule, Passes and Contact contain a live section (the events, passes, form). Keep that section on the page and move it, or edit the text around it.',
    go: { label: 'Open Pages', href: '/admin/collections/pages' },
  },
  {
    id: 'images',
    title: 'Upload and replace images',
    summary: 'All pictures live in the Media library and can be reused anywhere.',
    steps: [
      'Anywhere you see an image box, click "Create New" to upload a file from your computer, or "Choose from existing" to reuse one.',
      'Add a short description in "Alt" if you want (it helps screen readers). If you leave it empty the file name is used.',
      'Save. To swap a picture later, click the image box and choose a different one.',
    ],
    tip: 'Photos around 1,500 pixels wide are plenty. Very large files just load slower.',
    go: { label: 'Open Media library', href: '/admin/collections/media' },
  },
  {
    id: 'team',
    title: 'Add or change team photos',
    summary: 'The About page has a Team photos section with one box per person.',
    steps: [
      'Go to Pages → About WSO and scroll to the "Team photos" section.',
      'Open a person, click Photo → "Create New" and upload their headshot.',
      'Edit the name or role if needed. Drag the handle to reorder, or use "Add Team member" for a new person.',
      'Click Publish changes.',
    ],
    tip: 'Square-ish headshots with the face in the middle look best.',
    go: { label: 'Open Pages', href: '/admin/collections/pages' },
  },
  {
    id: 'guests',
    title: 'Add a guest and show them on the home page',
    summary: 'Guests have their own page and can appear in the home page carousel.',
    steps: [
      'Click "Guests" → "Create New".',
      'Enter the name, role/title, photo and bio.',
      'Tick "Featured" to show them on the home page (three spots, filled in the order guests were added; empty spots stay blank until you add someone).',
      'To choose exactly who appears and in what order, use Home Page → Featured guests.',
      'Save.',
    ],
    go: { label: 'Open Guests', href: '/admin/collections/guests' },
  },
  {
    id: 'schedule',
    title: 'Add events to the schedule',
    summary: 'Screenings, panels, workshops and competitions appear on the Schedule page.',
    steps: [
      'Click "Schedule / Events" → "Create New".',
      'Enter the title, pick the category, and set the start (and end) date and time.',
      'Add the location and a short description. Optionally add a picture and guests.',
      'Leave "Published" ticked and Save. Untick it to hide an event without deleting it.',
    ],
    go: { label: 'Open Schedule / Events', href: '/admin/collections/events' },
  },
  {
    id: 'passes',
    title: 'Edit passes, prices and the ticket link',
    summary: 'Pass cards show on the Passes page. The ticket link is set once for the whole site.',
    steps: [
      'Click "Passes" to add or edit a pass: name, price, description and the list of benefits.',
      'Tick "Highlight this pass" to give one card a glowing outline.',
      'To set where every "Get your passes" button goes, open Site Settings and paste the link in "Tickets / passes link".',
    ],
    go: { label: 'Open Passes', href: '/admin/collections/passes' },
  },
  {
    id: 'sponsors',
    title: 'Add sponsor logos',
    summary: 'Sponsors appear on the Sponsors page, grouped by tier.',
    steps: [
      'Click "Sponsors" → "Create New".',
      'Upload the logo (a PNG or SVG with a transparent background works best), enter the name, website and tier.',
      'If the logo is white or very light, tick "Logo is white / light-coloured" so it shows on a dark tile.',
      'Save. Check the Year matches the festival year in Site Settings.',
    ],
    go: { label: 'Open Sponsors', href: '/admin/collections/sponsors' },
  },
  {
    id: 'inboxes',
    title: 'Read messages and signups',
    summary: 'Three lists collect what visitors send you.',
    steps: [
      '"Inbox (Contact messages)" holds messages from the Contact page. Set the status to Handled once you reply.',
      '"Monologue Slam entries" holds signups with links to each self-tape, headshot and résumé. Set the status as you review.',
      '"Film submissions: notify list" holds people waiting for submissions to open. Tick "Notified" after you email them.',
    ],
    tip: 'The site does not send email by itself, so check these lists regularly.',
    go: { label: 'Open the Inbox', href: '/admin/collections/contact-messages' },
  },
  {
    id: 'settings',
    title: 'Change the menu, footer, contact details and social links',
    summary: 'Site-wide settings live in Site Settings.',
    steps: [
      'Click "Site Settings" in the left menu.',
      'Open a section: ticket link, contact details, social links, menu links, footer text and more.',
      'Click Save. The preview on the right shows the menu and footer.',
    ],
    go: { label: 'Open Site Settings', href: '/admin/globals/site-settings' },
  },
  {
    id: 'open-submissions',
    title: 'Open film submissions (or the Monologue Slam)',
    summary: 'Switch the Film Submissions page from "opening soon" to "open" without a developer.',
    steps: [
      'Open Site Settings → "Film submissions".',
      'Paste your FilmFreeway link in "Submission link". The page now shows a Submit button instead of the notify form.',
      'To close Monologue Slam signups, open Site Settings → "Monologue Slam" and untick "Signups are open".',
      'Save.',
    ],
    go: { label: 'Open Site Settings', href: '/admin/globals/site-settings' },
  },
  {
    id: 'preview',
    title: 'Preview, save and publish',
    summary: 'How to check your work before visitors see it.',
    steps: [
      'The preview panel on the right shows the real site. Click the eye icon to hide or show it.',
      'On Pages, your changes appear in the preview within a second and stay private (a draft) until you click "Publish changes".',
      'On the Home Page, Events, Guests, Sponsors, Passes and Site Settings, clicking Save updates the live site right away.',
      'Use the Responsive menu above the preview to see a phone-sized or tablet-sized view.',
    ],
  },
  {
    id: 'share-image',
    title: 'Change the picture shown when a link is shared',
    summary: 'When someone posts a link to the site on Facebook, WhatsApp, iMessage or LinkedIn, a preview picture and short text appear. Every page can have its own.',
    steps: [
      'Open the page (Pages → the page), or Home Page for the home page.',
      'Open the "Sharing" section.',
      'Under Share image click "Create New" and upload a picture, 1200 × 630 pixels (wide) works best.',
      'Optionally type a short Share description. Save or Publish.',
    ],
    tip: 'When film submissions open, replace the Film Submissions page image, since the default one says "Opening soon". Facebook and others remember old previews: paste the link into the Facebook Sharing Debugger and click "Scrape Again" to refresh it.',
  },
  {
    id: 'undo',
    title: 'Undo a mistake',
    summary: 'Pages keep their history.',
    steps: [
      'Open the page and click "Versions" at the top.',
      'Find an earlier version, open it and click "Restore this version".',
      'Deleted something else by accident? Tell the web administrator as soon as possible.',
    ],
  },
]

export const FAQ: { q: string; a: string }[] = [
  { q: 'I clicked Publish but the website still shows the old version.', a: 'Reload the page on the website (hold Shift and click reload). If it is still old, make sure the status at the top of the editor says "Published", not "Changed".' },
  { q: 'What is the difference between Save and Publish?', a: 'On Pages, changes save automatically as a draft and only go live when you click "Publish changes". Everywhere else, clicking Save updates the website immediately.' },
  { q: 'An image will not upload.', a: 'Check the file is a normal picture (JPG, PNG or WEBP) and not huge. Try again. If it keeps failing, tell the web administrator and mention the file name.' },
  { q: 'The preview is not showing.', a: 'Click the eye icon next to the Save or Publish button to show it. If your browser blocks it, reload the admin page.' },
  { q: 'How do I add another staff member?', a: 'Only administrators can do this: open Users → Create New, enter their email and a password, and choose a role. Editors can change content. Administrators can also manage users.' },
  { q: 'I forgot my password.', a: 'On the sign-in page click "Forgot password?". If that does not work, ask an administrator to reset it in Users.' },
  { q: 'Where do 2026 things go when we start a new year?', a: 'Events, guests and sponsors have a Year field. Change the festival year in Site Settings and add the new year\'s items; old ones stay saved.' },
]
