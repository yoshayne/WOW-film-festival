'use server'

import { headers } from 'next/headers'
import { getClient } from '../../../lib'
import { TOPICS } from '../../../collections/ContactMessages'

export type ContactState = {
  ok: boolean
  error?: string
  // Sent back on errors so the form keeps what the visitor typed
  values?: { name: string; email: string; topic: string; message: string }
}

// Simple spam brake: at most 5 messages per visitor per hour (kept in server memory).
const hits = new Map<string, number[]>()
const WINDOW = 60 * 60 * 1000
const LIMIT = 5

export async function sendMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Hidden "website" field: real visitors leave it empty, spam bots fill it in.
  if (String(form.get('website') ?? '').trim()) return { ok: true }

  const name = String(form.get('name') ?? '').trim()
  const email = String(form.get('email') ?? '').trim()
  const message = String(form.get('message') ?? '').trim()
  const topicRaw = String(form.get('topic') ?? 'general')
  const topic = TOPICS.some((t) => t.value === topicRaw) ? topicRaw : 'general'

  const values = { name, email, topic, message }
  if (!name || name.length > 120) return { ok: false, error: 'Please enter your name.', values }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200)
    return { ok: false, error: 'Please enter a valid email address.', values }
  if (message.length < 10) return { ok: false, error: 'Please write a message of at least a few words.', values }
  if (message.length > 4000) return { ok: false, error: 'Your message is too long (4,000 characters maximum).', values }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW)
  if (recent.length >= LIMIT) return { ok: false, error: 'You have sent several messages recently. Please try again later.', values }
  recent.push(now)
  hits.set(ip, recent)

  try {
    const payload = await getClient()
    await payload.create({
      collection: 'contact-messages',
      data: { name, email, topic: topic as any, message, status: 'new' },
      overrideAccess: true,
    })
    return { ok: true }
  } catch {
    return { ok: false, error: 'Sorry, something went wrong sending your message. Please try again.', values }
  }
}
