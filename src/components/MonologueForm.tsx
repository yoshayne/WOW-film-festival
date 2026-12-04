'use client'

import { useActionState } from 'react'
import { Send } from 'lucide-react'
import { submitMonologue, type MonologueState } from '../app/(site)/monologue-slam/actions'

export function MonologueForm() {
  const [state, action, pending] = useActionState<MonologueState, FormData>(submitMonologue, { ok: false })
  const v = state.values ?? {}

  if (state.ok) {
    return (
      <div className="form-done" role="status">
        <h2>You&rsquo;re signed up!</h2>
        <p>Thank you. The WSO team will review your self-tape and contact you by email about next steps.</p>
      </div>
    )
  }

  return (
    <form action={action} className="contact-form">
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" required maxLength={120} autoComplete="name" defaultValue={v.name} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={v.email} />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone (optional)</label>
        <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" defaultValue={v.phone} />
      </div>
      <div className="field">
        <label htmlFor="city">City (optional)</label>
        <input id="city" name="city" type="text" maxLength={120} autoComplete="address-level2" defaultValue={v.city} />
      </div>
      <div className="field">
        <label htmlFor="genre">Comedy or drama?</label>
        <select id="genre" name="genre" defaultValue={v.genre ?? 'either'}>
          <option value="comedy">Comedy</option>
          <option value="drama">Drama</option>
          <option value="either">Either / not sure</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="tapeUrl">Self-tape link</label>
        <input id="tapeUrl" name="tapeUrl" type="url" required placeholder="https://" defaultValue={v.tapeUrl} />
        <small>YouTube, Vimeo, Google Drive or Dropbox. Make sure anyone with the link can view it.</small>
      </div>
      <div className="field">
        <label htmlFor="headshotUrl">Headshot link</label>
        <input id="headshotUrl" name="headshotUrl" type="url" required placeholder="https://" defaultValue={v.headshotUrl} />
      </div>
      <div className="field">
        <label htmlFor="resumeUrl">Acting résumé link (optional if you add a bio)</label>
        <input id="resumeUrl" name="resumeUrl" type="url" placeholder="https://" defaultValue={v.resumeUrl} />
      </div>
      <div className="field">
        <label htmlFor="bio">Brief bio (optional if you add a résumé)</label>
        <textarea id="bio" name="bio" rows={5} maxLength={3000} defaultValue={v.bio} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      <button type="submit" className="btn btn-fill" disabled={pending}>
        <Send />
        {pending ? 'Sending…' : 'Submit my entry'}
      </button>
    </form>
  )
}
