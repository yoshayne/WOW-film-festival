import { getClient } from '../../lib'
import { MonologueForm } from '../MonologueForm'

export async function MonologueSection({ block }: { block?: any }) {
  let s: any = {}
  try {
    s = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const open = s?.monologueOpen !== false
  return (
    <div className="contact-grid">
      {open ? (
        <MonologueForm />
      ) : (
        <div className="form-done" role="status">
          <h2>Signups are closed</h2>
          <p>Thank you for your interest. Entries for the Monologue Slam are no longer being accepted.</p>
        </div>
      )}
      <aside className="contact-info">
        <h2>{block?.sideHeading || 'How it works'}</h2>
        {block?.sideText ? <p style={{ whiteSpace: 'pre-line' }}>{block.sideText}</p> : null}
      </aside>
    </div>
  )
}
