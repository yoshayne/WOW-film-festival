'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

/** Only active when the site is shown inside the admin's preview panel: re-draws the page after staff save a change. */
export function LivePreviewRefresh() {
  const router = useRouter()
  const [inFrame, setInFrame] = useState(false)
  useEffect(() => setInFrame(window.self !== window.top), [])
  if (!inFrame) return null
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={window.location.origin} />
}
