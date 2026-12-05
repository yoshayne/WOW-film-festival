import { driver, type DriveStep } from 'driver.js'
import 'driver.js/dist/driver.css'

type Step = { selector?: string; title: string; text: string; side?: 'left' | 'right' | 'top' | 'bottom' }

const WELCOME: Step[] = [
  { title: 'Welcome to the WSO admin 👋', text: 'This short tour shows you around. It takes about a minute. You can stop at any time and restart it from the "?" button in the bottom corner.' },
  { selector: '#nav-pages', title: 'Pages', text: 'Create and edit pages like About and Get Involved. Add sections, then publish.' },
  { selector: '#nav-events', title: 'Schedule / Events', text: 'Add screenings, panels, workshops and competitions. They show on the Schedule page.' },
  { selector: '#nav-passes', title: 'Passes', text: 'Edit pass names, prices and what each includes.' },
  { selector: '#nav-guests', title: 'Guests', text: 'Add guests with a photo and bio. Tick "Featured" to show them on the home page.' },
  { selector: '#nav-sponsors', title: 'Sponsors', text: 'Upload sponsor logos and choose their tier.' },
  { selector: '#nav-contact-messages', title: 'Inboxes', text: 'Messages from the Contact page. Below it are the Monologue Slam entries and the Film submissions notify list.' },
  { selector: '#nav-media', title: 'Media', text: 'Every uploaded picture lives here. You can reuse a picture anywhere.' },
  { selector: '#nav-global-home-page', title: 'Home Page', text: 'Change the home page text, images and buttons in one place.' },
  { selector: '#nav-global-site-settings', title: 'Site Settings', text: 'The ticket link, contact details, social links, menu and footer.' },
  { selector: '#nav-help', title: 'Help center', text: 'Step-by-step guides and answers to common questions. Come back any time.' },
  { selector: '#wso-help-button', title: 'Need a hand?', text: 'This "?" button is on every screen. Use it to restart this tour, take the page-editing tour, or open the Help center.', side: 'left' },
]

const PAGE_EDITOR: Step[] = [
  { title: 'Building a page', text: 'This is the page editor. Let\'s look at the parts you will use most.' },
  { selector: '#field-title', title: 'Title', text: 'The big heading at the top of the page.' },
  { selector: '#field-intro', title: 'Intro', text: 'An optional short line shown under the title.' },
  { selector: '#field-sections', title: 'Sections', text: 'A page is a stack of sections. Click "Add Section" to add text, images, cards, team photos, guests or a button. Drag the handle on the left of a section to reorder it.' },
  { selector: '#field-slug', title: 'Slug (web address)', text: 'Required to publish. "about" becomes /about. Use lowercase words and dashes.', side: 'left' },
  { selector: '#live-preview-toggler', title: 'Live preview', text: 'Shows the real page next to the editor and updates as you type. Click it to hide or show the preview.', side: 'left' },
  { selector: '#action-save', title: 'Publish changes', text: 'Changes are saved as a private draft automatically. Click this when you are ready for visitors to see them.', side: 'left' },
]

export type TourName = 'welcome' | 'page'

export function startTour(name: TourName, onEnd?: () => void) {
  const defs = name === 'welcome' ? WELCOME : PAGE_EDITOR
  const steps: DriveStep[] = defs
    .filter((s) => !s.selector || document.querySelector(s.selector))
    .map((s) => ({
      ...(s.selector ? { element: s.selector } : {}),
      popover: { title: s.title, description: s.text, side: s.side ?? (s.selector?.startsWith('#nav') ? 'right' : 'bottom'), align: 'start' as const },
    }))
  if (!steps.length) return
  const d = driver({
    showProgress: true,
    allowClose: true,
    overlayOpacity: 0.65,
    stagePadding: 6,
    nextBtnText: 'Next',
    prevBtnText: 'Back',
    doneBtnText: 'Done',
    progressText: '{{current}} of {{total}}',
    steps,
    onDestroyed: () => onEnd?.(),
  })
  d.drive()
}
