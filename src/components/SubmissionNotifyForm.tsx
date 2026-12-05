'use client'

import { useActionState } from 'react'
import { Bell } from 'lucide-react'
import { joinNotifyList, type SignupState } from '../app/(site)/film-submissions/actions'

export function SubmissionNotifyForm() {
  const [state, action, pending] = useActionState<SignupState, FormData>(joinNotifyList, { ok: false })
  const v = state.values

  if (state.ok) {
    return (
      <div className="form-done" role="status">
        <h2>You&rsquo;re on the list!</h2>
        <p>We&rsquo;ll email you as soon as film submissions open.</p>
      </div>
    )
  }

  return (
    <form action={action} className="contact-form">
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" required maxLength={120} autoComplete="name" defaultValue={v?.name} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={v?.email} />
      </div>
      <div className="field">
        <label htmlFor="projectType">What do you plan to submit?</label>
        <select id="projectType" name="projectType" defaultValue={v?.projectType ?? 'unsure'}>
          <option value="short">Short film</option>
          <option value="feature">Feature film</option>
          <option value="tv">TV pilot or series</option>
          <option value="doc">Documentary</option>
          <option value="unsure">Not sure yet</option>
        </select>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      <button type="submit" className="btn btn-fill" disabled={pending}>
        <Bell />
        {pending ? 'Saving…' : 'Notify me'}
      </button>
    </form>
  )
}
