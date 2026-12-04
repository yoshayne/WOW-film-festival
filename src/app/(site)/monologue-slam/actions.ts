'use server'

import { headers } from 'next/headers'
import { getClient } from '../../../lib'

export type MonologueState = {
  ok: boolean
  error?: string
  values?: Record<string, string>
}

// Simple spam brake: at most 5 signups per visitor per hour (kept in server memory).
const hits = new Map<string, number[]>()
const WINDOW = 60 * 60 * 1000
const LIMIT = 5

const isUrl = (v: string) => {
  try {
    const u = new URL(v)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

export async function submitMonologue(_prev: MonologueState, form: FormData): Promise<MonologueState> {
  if (String(form.get('website') ?? '').trim()) return { ok: true } // spam trap

  const get = (k: string) => String(form.get(k) ?? '').trim()
  const values = {
    name: get('name'), email: get('email'), phone: get('phone'), city: get('city'), genre: get('genre'),
    tapeUrl: get('tapeUrl'), headshotUrl: get('headshotUrl'), resumeUrl: get('resumeUrl'), bio: get('bio'),
  }
  const fail = (error: string): MonologueState => ({ ok: false, error, values })

  if (!values.name || values.name.length > 120) return fail('Please enter your name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email) || values.email.length > 200) return fail('Please enter a valid email address.')
  if (values.phone.length > 40 || values.city.length > 120) return fail('Phone or city is too long.')
  if (!isUrl(values.tapeUrl)) return fail('Please paste the link to your self-tape (it should start with https://).')
  if (!isUrl(values.headshotUrl)) return fail('Please paste a link to your headshot (it should start with https://).')
  if (values.resumeUrl && !isUrl(values.resumeUrl)) return fail('The résumé link should start with https://.')
  if (!values.resumeUrl && values.bio.length < 20) return fail('Please add a link to your acting résumé, or write a brief bio.')
  if (values.bio.length > 3000) return fail('Your bio is too long (3,000 characters maximum).')
  if ([values.tapeUrl, values.headshotUrl, values.resumeUrl].some((u) => u.length > 600)) return fail('One of the links is too long.')

  const payload = await getClient()
  try {
    const s: any = await payload.findGlobal({ slug: 'site-settings' })
    if (s?.monologueOpen === false) return fail('Monologue Slam signups are closed.')
  } catch {}

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW)
  if (recent.length >= LIMIT) return fail('You have submitted several times recently. Please try again later.')
  recent.push(now)
  hits.set(ip, recent)

  try {
    await payload.create({
      collection: 'monologue-entries',
      data: {
        name: values.name,
        email: values.email,
        phone: values.phone || undefined,
        city: values.city || undefined,
        genre: (['comedy', 'drama', 'either'].includes(values.genre) ? values.genre : 'either') as any,
        tapeUrl: values.tapeUrl,
        headshotUrl: values.headshotUrl,
        resumeUrl: values.resumeUrl || undefined,
        bio: values.bio || undefined,
        status: 'new',
      },
      overrideAccess: true,
    })
    return { ok: true }
  } catch {
    return fail('Sorry, something went wrong sending your entry. Please try again.')
  }
}
