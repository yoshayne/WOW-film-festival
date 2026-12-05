import { ExternalLink } from 'lucide-react'
import { getClient } from '../../../lib'
import { SubmissionNotifyForm } from '../../../components/SubmissionNotifyForm'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Film Submissions – WSO TV & Film Festival' }

export default async function FilmSubmissionsPage() {
  let s: any = {}
  try {
    s = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const openUrl: string = (s?.submissionsUrl || '').trim()
  const isOpen = Boolean(openUrl)

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Film Submissions</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          <p>{isOpen ? 'Submissions are open. Send us your film or television project.' : 'Submissions are opening soon. Leave your details and we will email you the moment they open.'}</p>
        </div>
      </div>
      <div className="wrap blocks">
        <div className="submissions-grid">
          <img
            className="submissions-art"
            src="/brand/film-submissions-soon.webp"
            alt="WSO TV & Film Festival, April 22 to 25, 2027, Columbia, South Carolina. Film submissions opening soon."
          />
          <div>
            {isOpen ? (
              <div className="form-done" role="status">
                <h2>Submissions are open!</h2>
                <p style={{ marginBottom: 20 }}>Submit your film or TV project for the 2027 WSO TV &amp; Film Festival.</p>
                <a className="btn btn-fill" href={openUrl} target="_blank" rel="noopener noreferrer"><ExternalLink />Submit your film</a>
              </div>
            ) : (
              <>
                <h2 className="submissions-h">Get notified when submissions open</h2>
                <SubmissionNotifyForm />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
