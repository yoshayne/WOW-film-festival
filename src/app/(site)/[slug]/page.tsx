import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { getClient, mediaUrl, shareMetadata, SHARE_IMAGE_BY_SLUG, SHARE_IMAGE_SUBMISSIONS_OPEN, submissionsOpen } from '../../../lib'
import { PageView } from '../../../components/PageView'
import { functionalPages } from '../../../seed/defaults'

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
  if (docs[0]) return docs[0] as any
  // Safety net: until the built-in pages have been created (first start after an update), show the default version.
  try {
    const settings: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    if (!String(settings?.appliedPatches || '').includes('functional-pages')) {
      return functionalPages(settings).find((p) => p.slug === slug) as any
    }
  } catch {}
  return undefined
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug, (await draftMode()).isEnabled)
  if (!page) return { title: 'WSO TV & Film Festival' }
  let fallbackImage = SHARE_IMAGE_BY_SLUG[slug]
  if (slug === 'film-submissions') {
    try {
      if (submissionsOpen(await (await getClient()).findGlobal({ slug: 'site-settings' }))) fallbackImage = SHARE_IMAGE_SUBMISSIONS_OPEN
    } catch {}
  }
  return shareMetadata({
    title: `${page.title} – WSO TV & Film Festival`,
    description: page.shareDescription || page.intro || 'WSO TV & Film Festival · April 22–25, 2027 · Columbia, South Carolina',
    image: mediaUrl(page.shareImage) || fallbackImage,
    path: `/${slug}`,
  })
}

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const { slug } = await params
  const preview = (await draftMode()).isEnabled
  const page = await getPage(slug, preview)
  if (!page) notFound()
  return <PageView page={page} searchParams={await searchParams} />
}
