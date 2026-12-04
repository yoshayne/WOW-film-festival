'use client'

import { useActionState } from 'react'
import { Send } from 'lucide-react'
import { sendMessage, type ContactState } from '../app/(site)/contact/actions'

const TOPICS = [
  { label: 'General question', value: 'general' },
  { label: 'Sponsorship', value: 'sponsorship' },
  { label: 'Volunteering', value: 'volunteer' },
  { label: 'Press & media', value: 'press' },
  { label: 'Film / TV submissions', value: 'submissions' },
]

export function ContactForm({ defaultTopic }: { defaultTopic: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { ok: false })

  if (state.ok) {
    return (
      <div className="form-done" role="status">
        <h2>Thank you!</h2>
        <p>Your message has been sent. The WSO team will get back to you soon.</p>
      </div>
    )
  }

  return (
    <form action={action} className="contact-form">
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" required maxLength={120} autoComplete="name" defaultValue={state.values?.name} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={state.values?.email} />
      </div>
      <div className="field">
        <label htmlFor="topic">What is this about?</label>
        <select id="topic" name="topic" defaultValue={state.values?.topic ?? defaultTopic}>
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} required minLength={10} maxLength={4000} defaultValue={state.values?.message} />
      </div>
      {/* Spam trap: hidden from people, bots tend to fill it in */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      <button type="submit" className="btn btn-fill" disabled={pending}>
        <Send />
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
