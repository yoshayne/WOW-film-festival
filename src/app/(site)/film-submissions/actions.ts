'use server'

import { headers } from 'next/headers'
import { getClient } from '../../../lib'
import { PROJECT_TYPES } from '../../../collections/SubmissionSignups'

export type SignupState = { ok: boolean; error?: string; values?: { name: string; email: string; projectType: string } }

// Simple spam brake: at most 5 signups per visitor per hour (kept in server memory).
const hits = new Map<string, number[]>()
const WINDOW = 60 * 60 * 1000
const LIMIT = 5

export async function joinNotifyList(_prev: SignupState, form: FormData): Promise<SignupState> {
  if (String(form.get('website') ?? '').trim()) return { ok: true } // spam trap

  const name = String(form.get('name') ?? '').trim()
  const email = String(form.get('email') ?? '').trim().toLowerCase()
  const typeRaw = String(form.get('projectType') ?? 'unsure')
  const projectType = PROJECT_TYPES.some((t) => t.value === typeRaw) ? typeRaw : 'unsure'
  const values = { name, email, projectType }

  if (!name || name.length > 120) return { ok: false, error: 'Please enter your name.', values }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) return { ok: false, error: 'Please enter a valid email address.', values }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW)
  if (recent.length >= LIMIT) return { ok: false, error: 'You have signed up several times recently. Please try again later.', values }
  recent.push(now)
  hits.set(ip, recent)

  try {
    const payload = await getClient()
    // Same email twice? Treat it as already signed up, without saying whether the address is on the list.
    const existing = await payload.find({ collection: 'submission-signups', where: { email: { equals: email } }, limit: 1, overrideAccess: true })
    if (!existing.docs.length) {
      await payload.create({
        collection: 'submission-signups',
        data: { name, email, projectType: projectType as any, notified: false },
        overrideAccess: true,
      })
    }
    return { ok: true }
  } catch {
    return { ok: false, error: 'Sorry, something went wrong. Please try again.', values }
  }
}
