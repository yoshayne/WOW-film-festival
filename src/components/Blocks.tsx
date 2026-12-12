import { RichText } from '@payloadcms/richtext-lexical/react'
import { getClient, mediaUrl, submissionsOpen } from '../lib'
import { GuestCard } from './GuestCard'
import { SmartLink } from './SmartLink'
import { ScheduleSection } from './sections/ScheduleSection'
import { PassesSection } from './sections/PassesSection'
import { SponsorsSection } from './sections/SponsorsSection'
import { ContactSection } from './sections/ContactSection'
import { NotifySection } from './sections/NotifySection'
import { MonologueSection } from './sections/MonologueSection'

export { SmartLink }

async function GuestGrid({ block }: { block: any }) {
  const payload = await getClient()
  const ids = (block.guests ?? []).map((g: any) => (typeof g === 'object' ? g.id : g))
  const { docs } = await payload.find({
    collection: 'guests',
    depth: 1,
    limit: 100,
    sort: 'name',
    ...(ids.length ? { where: { id: { in: ids } } } : {}),
  })
  return (
    <section className="guest-grid-block">
      {block.heading ? <h2>{block.heading}</h2> : null}
      {docs.length ? (
        <div className="guest-grid">{docs.map((g: any) => <GuestCard key={g.id} guest={g} showRole />)}</div>
      ) : (
        <p className="empty">Guests will be announced soon.</p>
      )}
    </section>
  )
}

export async function Blocks({ blocks, searchParams }: { blocks?: any[] | null; searchParams?: Record<string, string | undefined> }) {
  if (!blocks?.length) return null
  // Cards that point to the Film Submissions page say "Submit your film" once submissions are open.
  let subsOpen = false
  if (blocks.some((b) => b.blockType === 'cardGrid')) {
    try {
      subsOpen = submissionsOpen(await (await getClient()).findGlobal({ slug: 'site-settings' }))
    } catch {}
  }
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.blockType) {
          case 'text':
            return <div className="prose" key={b.id ?? i}><RichText data={b.content} /></div>
          case 'image': {
            const url = mediaUrl(b.image, 'wide')
            return url ? (
              <figure className={`fig ${b.width ?? 'wide'}`} key={b.id ?? i}>
                <img src={url} alt={b.image?.alt ?? ''} />
                {b.caption ? <figcaption>{b.caption}</figcaption> : null}
              </figure>
            ) : null
          }
          case 'imageText': {
            const url = mediaUrl(b.image, 'wide')
            return (
              <section className={`img-text ${b.imageSide === 'right' ? 'right' : ''}`} key={b.id ?? i}>
                <div className="it-img">{url ? <img src={url} alt={b.image?.alt ?? ''} /> : null}</div>
                <div className="prose">
                  {b.heading ? <h2>{b.heading}</h2> : null}
                  {b.content ? <RichText data={b.content} /> : null}
                  {b.url && b.label ? <p><SmartLink href={b.url} className="btn btn-line btn-sm">{b.label}</SmartLink></p> : null}
                </div>
              </section>
            )
          }
          case 'teamGrid':
            return (
              <section className="team-block" key={b.id ?? i}>
                {b.heading ? <h2>{b.heading}</h2> : null}
                {b.intro ? <p className="team-intro">{b.intro}</p> : null}
                <div className="team-grid">
                  {(b.members ?? []).map((m: any) => {
                    const photo = mediaUrl(m.photo, 'thumbnail')
                    return (
                      <div className="team-card" key={m.id ?? m.name}>
                        {photo ? (
                          <img className="team-photo" src={photo} alt={m.name} loading="lazy" />
                        ) : (
                          <svg className="team-photo" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
                            <rect width="200" height="200" fill="#b9bbc0" />
                            <circle cx="100" cy="72" r="36" fill="#5b5d62" />
                            <path d="M20 200c0-50 36-76 80-76s80 26 80 76Z" fill="#5b5d62" />
                          </svg>
                        )}
                        <div className="team-info">
                          <div className="team-name">{m.name}</div>
                          {m.role ? <div className="team-role">{m.role}</div> : null}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )
          case 'cardGrid':
            return (
              <section className="card-grid-block" key={b.id ?? i}>
                {b.heading ? <h2>{b.heading}</h2> : null}
                <div className="cards-grid">
                  {(b.cards ?? []).map((c: any) => (
                    <article className="card-item" key={c.id ?? c.title}>
                      {c.tag ? <span className="card-tag">{c.tag}</span> : null}
                      <h3>{c.title}</h3>
                      {c.text ? <p>{c.text}</p> : null}
                      {c.url && c.label ? <SmartLink href={c.url} className="btn btn-line btn-sm">{subsOpen && c.url === '/film-submissions' ? 'Submit your film' : c.label}</SmartLink> : null}
                    </article>
                  ))}
                </div>
              </section>
            )
          case 'scheduleList':
            return <ScheduleSection block={b} searchParams={searchParams} key={b.id ?? i} />
          case 'passesList':
            return <PassesSection block={b} key={b.id ?? i} />
          case 'sponsorsList':
            return <SponsorsSection block={b} key={b.id ?? i} />
          case 'contactForm':
            return <ContactSection block={b} searchParams={searchParams} key={b.id ?? i} />
          case 'notifyForm':
            return <NotifySection block={b} key={b.id ?? i} />
          case 'monologueForm':
            return <MonologueSection block={b} key={b.id ?? i} />
          case 'guestGrid':
            return <GuestGrid block={b} key={b.id ?? i} />
          case 'cta':
            return (
              <section className="cta-block" key={b.id ?? i}>
                <h2>{b.heading}</h2>
                {b.text ? <p>{b.text}</p> : null}
                {b.url && b.label ? <SmartLink href={b.url} className="btn btn-fill">{b.label}</SmartLink> : null}
              </section>
            )
          default:
            return null
        }
      })}
    </>
  )
}
