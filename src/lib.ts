import config from '@payload-config'
import { getPayload } from 'payload'

export const getClient = async () => getPayload({ config })

type MediaLike = { url?: string | null; sizes?: Record<string, { url?: string | null } | undefined> } | number | string | null | undefined

/** Returns an image URL from an uploaded Media item, or the fallback when none was chosen. */
export function mediaUrl(m: MediaLike, size?: string, fallback?: string): string | undefined {
  if (m && typeof m === 'object') {
    return (size && m.sizes?.[size]?.url) || m.url || fallback || undefined
  }
  return fallback
}

export const DEFAULT_NAV = [
  { label: 'Home', url: '/' },
  { label: 'About WSO', url: '/about' },
  {
    label: 'Festival',
    url: '',
    children: [
      { label: 'Guests', url: '/guests' },
      { label: 'Experience Columbia', url: '/experience-columbia' },
    ],
  },
  { label: 'Schedule', url: '/schedule' },
  { label: 'Passes', url: '/passes' },
  {
    label: 'Get Involved',
    url: '/get-involved',
    children: [
      { label: 'Film submissions', url: '/film-submissions' },
      { label: 'Sponsors', url: '/sponsors' },
      { label: 'Volunteer', url: '/contact?topic=volunteer' },
    ],
  },
  { label: 'Contact', url: '/contact' },
]
