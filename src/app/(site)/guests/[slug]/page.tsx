import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { getClient, mediaUrl } from '../../../../lib'

export const dynamic = 'force-dynamic'

export default async function GuestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getClient()
  const { docs } = await payload.find({ collection: 'guests', where: { slug: { equals: slug } }, depth: 1, limit: 1 })
  const g: any = docs[0]
  if (!g) notFound()
  const photo = mediaUrl(g.photo, 'card')
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>{g.name}</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          {g.title ? <p>{g.title}</p> : null}
        </div>
      </div>
      <div className="wrap blocks">
        <section className="img-text">
          <div className="it-img">{photo ? <img src={photo} alt={g.name} /> : null}</div>
          <div className="prose">{g.bio ? <RichText data={g.bio} /> : <p>Bio coming soon.</p>}</div>
        </section>
      </div>
    </>
  )
}
