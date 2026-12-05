import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { getClient } from '../../../lib'
import { PageView } from '../../../components/PageView'

export const dynamic = 'force-dynamic'

async function getPage(slug: string, preview = false) {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'pages',
    // Visitors only ever see published pages. Staff previewing from the admin also see the latest draft.
    where: preview ? { slug: { equals: slug } } : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    draft: preview,
    overrideAccess: preview,
    depth: 2,
    limit: 1,
  })
  return docs[0] as any
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug, (await draftMode()).isEnabled)
  return { title: page ? `${page.title} – WSO TV & Film Festival` : 'WSO TV & Film Festival' }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const preview = (await draftMode()).isEnabled
  const page = await getPage(slug, preview)
  if (!page) notFound()
  return <PageView page={page} />
}
