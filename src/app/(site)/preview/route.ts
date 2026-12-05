import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getClient } from '../../../lib'

// Opens the draft preview. Only works for signed-in staff, so drafts are never public.
export async function GET(request: Request) {
  const payload = await getClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return new Response('Please sign in to the admin first.', { status: 401 })

  const id = new URL(request.url).searchParams.get('id') || ''
  const draft = await draftMode()
  draft.enable()
  redirect(/^\d+$/.test(id) ? `/preview/${id}` : '/')
}
