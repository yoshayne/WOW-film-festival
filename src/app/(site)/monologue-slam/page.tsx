import { getClient } from '../../../lib'
import { MonologueForm } from '../../../components/MonologueForm'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'The Monologue Slam – WSO TV & Film Festival' }

export default async function MonologueSlamPage() {
  let s: any = {}
  try {
    s = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const open = s?.monologueOpen !== false

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>The Monologue Slam</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          <p>Actors, bring us the monologue that shows what you can do. Three minutes. Comedy or drama.</p>
        </div>
      </div>
      <div className="wrap blocks">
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
            <h2>How it works</h2>
            <p className="ci-sub">Submit a short self-tape, headshot, and acting résumé or brief bio for a chance to compete live in Columbia, South Carolina.</p>
            <p>Selected actors will perform before a panel of industry professionals and a festival audience.</p>
            <p><strong>The prize:</strong> the grand prize winner receives $200 cash and a private 15-minute career conversation with a participating casting director. The top three performers will be recognized at The Awards, the festival&rsquo;s Saturday evening gala.</p>
          </aside>
        </div>
      </div>
    </>
  )
}
