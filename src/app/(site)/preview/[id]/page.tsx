import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import { getClient } from '../../../../lib'
import { PageView } from '../../../../components/PageView'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Preview – WSO Admin', robots: { index: false, follow: false } }

// Admin preview of one page by its ID, so a brand-new page with no web address yet still shows what is being built.
export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await draftMode()).isEnabled) notFound()
  const { id } = await params
  let page: any
  try {
    page = await (await getClient()).findByID({ collection: 'pages', id, draft: true, overrideAccess: true, depth: 2 })
  } catch {
    notFound()
  }
  if (!page) notFound()
  return <PageView page={page} />
}
