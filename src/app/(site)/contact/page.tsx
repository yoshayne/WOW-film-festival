import { Mail, MapPin, Phone } from 'lucide-react'
import { getClient } from '../../../lib'
import { ContactForm } from '../../../components/ContactForm'
import { TOPICS } from '../../../collections/ContactMessages'
import { WSO } from '../../../site-defaults'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Contact – WSO TV & Film Festival' }

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams
  const defaultTopic = TOPICS.some((t) => t.value === topic) ? topic! : 'general'
  let s: any = {}
  try {
    s = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const email = s?.contactEmail || WSO.email
  const phone = s?.contactPhone || WSO.phone
  const intro =
    s?.contactIntro ||
    'Questions about the festival, sponsorship, volunteering or submissions? Send us a message and the WSO team will get back to you.'

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Contact</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          <p>{intro}</p>
        </div>
      </div>
      <div className="wrap blocks">
        <div className="contact-grid">
          <ContactForm defaultTopic={defaultTopic} />
          <aside className="contact-info">
            <h2>WSO TV &amp; Film Festival</h2>
            <p className="ci-sub">Columbia, South Carolina</p>
            <a className="ci-row" href={`mailto:${email}`}><Mail />{email}</a>
            <a className="ci-row" href={`tel:${String(phone).replace(/[^+\d]/g, '')}`}><Phone />{phone}</a>
            {s?.contactAddress ? (
              <div className="ci-row"><MapPin /><span style={{ whiteSpace: 'pre-line' }}>{s.contactAddress}</span></div>
            ) : null}
          </aside>
        </div>
      </div>
    </>
  )
}
