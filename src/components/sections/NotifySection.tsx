import { ExternalLink } from 'lucide-react'
import { getClient, mediaUrl } from '../../lib'
import { SubmissionNotifyForm } from '../SubmissionNotifyForm'

export async function NotifySection({ block }: { block?: any }) {
  let s: any = {}
  try {
    s = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const openUrl: string = (s?.submissionsUrl || '').trim()
  const isOpen = Boolean(openUrl)
  const art = mediaUrl(block?.image, 'wide', '/brand/film-submissions-soon.webp')
  const lead = isOpen
    ? block?.openText || 'Submissions are open. Send us your film or television project.'
    : block?.soonText || 'Submissions are opening soon. Leave your details and we will email you the moment they open.'

  return (
    <section>
      <p className="submissions-lead">{lead}</p>
      <div className="submissions-grid">
        <img className="submissions-art" src={art} alt={block?.image?.alt || 'WSO TV & Film Festival, April 22 to 25, 2027, Columbia, South Carolina. Film submissions.'} />
        <div>
          {isOpen ? (
            <div className="form-done" role="status">
              <h2>Submissions are open!</h2>
              <p style={{ marginBottom: 20 }}>Submit your film or TV project for the 2027 WSO TV &amp; Film Festival.</p>
              <a className="btn btn-fill" href={openUrl} target="_blank" rel="noopener noreferrer"><ExternalLink />Submit your film</a>
            </div>
          ) : (
            <>
              <h2 className="submissions-h">{block?.heading || 'Get notified when submissions open'}</h2>
              <SubmissionNotifyForm />
            </>
          )}
        </div>
      </div>
    </section>
  )
}
