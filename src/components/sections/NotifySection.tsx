import { ExternalLink } from 'lucide-react'
import { getClient, mediaUrl, submissionsOpen } from '../../lib'
import { SubmissionNotifyForm } from '../SubmissionNotifyForm'

const DEADLINES = [
  { name: 'Early', dates: 'Dec 15 – Jan 14', tone: 'early' },
  { name: 'Regular', dates: 'Jan 15 – Feb 19', tone: 'regular' },
  { name: 'Late', dates: 'Feb 20 – Mar 6', tone: 'late' },
]

export async function NotifySection({ block }: { block?: any }) {
  let s: any = {}
  try {
    s = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const openUrl: string = (s?.submissionsUrl || '').trim()
  const isOpen = submissionsOpen(s)
  const art = mediaUrl(block?.image, 'wide', isOpen ? '/brand/submissions-open-poster.webp' : '/brand/film-submissions-soon.webp')
  const lead = isOpen
    ? block?.openText || 'Submissions are open. Send us your film or television project.'
    : block?.soonText || 'Submissions are opening soon. Leave your details and we will email you the moment they open.'

  return (
    <section>
      <p className="submissions-lead">{lead}</p>
      <div className="submissions-grid">
        <img className="submissions-art" src={art} alt={block?.image?.alt || (isOpen ? 'Submissions open for the WSO TV & Film Festival, April 22 to 25, 2027. Early deadline Dec 15 to Jan 14, regular Jan 15 to Feb 19, late Feb 20 to Mar 6.' : 'WSO TV & Film Festival, April 22 to 25, 2027, Columbia, South Carolina. Film submissions.')} />
        <div>
          {isOpen ? (
            <div className="form-done" role="status">
              <h2>Submissions are open!</h2>
              <p style={{ marginBottom: 20 }}>Submit your film or TV project for the 2027 WSO TV &amp; Film Festival.</p>
              <a className="btn btn-fill" href={openUrl} target="_blank" rel="noopener noreferrer"><ExternalLink />Submit your film</a>
              <h3 className="deadlines-h">Submission deadlines</h3>
              <ul className="deadlines">
                {DEADLINES.map((d) => (
                  <li key={d.name} className={`dl-${d.tone}`}><strong>{d.name}</strong><span>{d.dates}</span></li>
                ))}
              </ul>
              <p className="deadlines-cat">Short films · Feature films · Documentaries · Reality TV pilots · TV / series episodes · Vertical dramas · AI films · Monologue Slam (actors)</p>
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
