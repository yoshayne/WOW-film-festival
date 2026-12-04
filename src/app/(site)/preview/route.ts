import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getClient } from '../../../lib'

// Opens the draft preview. Only works for signed-in staff, so drafts are never public.
export async function GET(request: Request) {
  const payload = await getClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return new Response('Please sign in to the admin first.', { status: 401 })

  const slug = new URL(request.url).searchParams.get('slug') || ''
  const draft = await draftMode()
  draft.enable()
  redirect(`/${slug.replace(/^\/+/, '')}`)
}
