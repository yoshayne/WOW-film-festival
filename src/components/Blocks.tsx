import Link from 'next/link'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { getClient, mediaUrl } from '../lib'
import { GuestCard } from './GuestCard'

const isExternal = (u: string) => /^https?:\/\//.test(u)
export function SmartLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return isExternal(href) ? (
    <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  )
}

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

export async function Blocks({ blocks }: { blocks?: any[] | null }) {
  if (!blocks?.length) return null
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
                      {c.url && c.label ? <SmartLink href={c.url} className="btn btn-line btn-sm">{c.label}</SmartLink> : null}
                    </article>
                  ))}
                </div>
              </section>
            )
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
