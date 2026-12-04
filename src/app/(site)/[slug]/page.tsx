import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getClient } from '../../../lib'
import { Blocks } from '../../../components/Blocks'

export const dynamic = 'force-dynamic'

async function getPage(slug: string) {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    depth: 2,
    limit: 1,
  })
  return docs[0] as any
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)
  return { title: page ? `${page.title} – WSO TV & Film Festival` : 'WSO TV & Film Festival' }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) notFound()
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>{page.title}</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          {page.intro ? <p>{page.intro}</p> : null}
        </div>
      </div>
      <div className="wrap blocks">
        <Blocks blocks={page.sections} />
      </div>
    </>
  )
}
