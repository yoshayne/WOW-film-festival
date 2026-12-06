import { Mail, MapPin, Phone } from 'lucide-react'
import { getClient } from '../../lib'
import { ContactForm } from '../ContactForm'
import { TOPICS } from '../../collections/ContactMessages'
import { WSO } from '../../site-defaults'

export async function ContactSection({ block, searchParams }: { block?: any; searchParams?: Record<string, string | undefined> }) {
  const topic = searchParams?.topic
  const defaultTopic = TOPICS.some((t) => t.value === topic) ? topic! : 'general'
  let s: any = {}
  try {
    s = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const email = s?.contactEmail || WSO.email
  const phone = s?.contactPhone || WSO.phone
  return (
    <div className="contact-grid">
      <ContactForm defaultTopic={defaultTopic} />
      <aside className="contact-info">
        <h2>{block?.heading || 'WSO TV & Film Festival'}</h2>
        <p className="ci-sub">Columbia, South Carolina</p>
        <a className="ci-row" href={`mailto:${email}`}><Mail />{email}</a>
        <a className="ci-row" href={`tel:${String(phone).replace(/[^+\d]/g, '')}`}><Phone />{phone}</a>
        {s?.contactAddress ? <div className="ci-row"><MapPin /><span style={{ whiteSpace: 'pre-line' }}>{s.contactAddress}</span></div> : null}
      </aside>
    </div>
  )
}
