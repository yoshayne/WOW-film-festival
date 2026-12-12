import config from '@payload-config'
import { getPayload } from 'payload'
import { headers } from 'next/headers'

export const getClient = async () => getPayload({ config })

type MediaLike = { url?: string | null; sizes?: Record<string, { url?: string | null } | undefined> } | number | string | null | undefined

/** Returns an image URL from an uploaded Media item, or the fallback when none was chosen. */
export function mediaUrl(m: MediaLike, size?: string, fallback?: string): string | undefined {
  if (m && typeof m === 'object') {
    const u = (size && m.sizes?.[size]?.url) || m.url
    // Make uploaded-image links relative so they work on any domain (Railway URL or wsofestival.com).
    return u ? u.replace(/^https?:\/\/[^/]+(?=\/api\/)/, '') : fallback || undefined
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

const SITE_NAME = 'WSO TV & Film Festival'
export const SITE_URL = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** True when a submission link is saved and (if an opening day is set) that day has arrived. */
export function submissionsOpen(settings: any): boolean {
  if (!String(settings?.submissionsUrl || '').trim()) return false
  const d = settings?.submissionsOpenDate
  return !d || new Date(d).getTime() <= Date.now()
}

/** The address the visitor is actually using (wsofestival.com, the Railway URL, ...). Falls back to SITE_URL. */
export async function getOrigin(): Promise<string> {
  try {
    const h = await headers()
    const host = (h.get('x-forwarded-host') || h.get('host') || '').split(',')[0].trim()
    if (!host) return SITE_URL
    const local = /^(localhost|127\.0\.0\.1)(:|$)/.test(host)
    const proto = (h.get('x-forwarded-proto') || (local ? 'http' : 'https')).split(',')[0].trim()
    return `${proto}://${host}`
  } catch {
    return SITE_URL
  }
}

/** Default share pictures shipped with the site (1200x630). Staff can override them in the admin. */
export const DEFAULT_SHARE_IMAGE = '/brand/share-home.jpg'
export const SHARE_IMAGE_SUBMISSIONS_OPEN = '/brand/share-film-submissions-open.jpg'
export const SHARE_IMAGE_BY_SLUG: Record<string, string> = {
  'film-submissions': '/brand/share-film-submissions.jpg',
}

/** The tags that control how a link looks when it is shared (Facebook, iMessage, WhatsApp, LinkedIn, X...). */
export function shareMetadata({ title, description, image, path }: { title: string; description: string; image?: string; path: string }) {
  const img = image || DEFAULT_SHARE_IMAGE
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website' as const,
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image' as const, title, description, images: [img] },
  }
}
