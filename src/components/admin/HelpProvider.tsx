'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { startTour, type TourName } from './tours'

const SEEN_KEY = 'wso-welcome-tour-seen'
const PENDING_KEY = 'wso-tour-pending'
const EDIT_VIEW = /^\/admin\/collections\/pages\/[^/]+$/

function runPendingTour() {
  try {
    sessionStorage.removeItem(PENDING_KEY)
  } catch {}
  startTour('page')
}

/** Wraps the whole admin: adds the floating "?" help button and runs the guided tours. */
export function HelpProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Anything in the admin can ask for a tour: window.dispatchEvent(new CustomEvent('wso-tour', { detail: 'welcome' }))
  useEffect(() => {
    const handler = (e: Event) => {
      const name = (e as CustomEvent<TourName>).detail
      setOpen(false)
      if (name === 'page') {
        // The page editor tour needs an open page. Remember the request, then open the first existing page.
        try {
          sessionStorage.setItem(PENDING_KEY, 'page')
        } catch {}
        if (EDIT_VIEW.test(window.location.pathname)) runPendingTour()
        else router.push('/admin/collections/pages')
        return
      }
      startTour(name)
    }
    window.addEventListener('wso-tour', handler)
    return () => window.removeEventListener('wso-tour', handler)
  }, [router])

  // Carry a requested page tour across navigation: pages list -> first page -> start the tour.
  useEffect(() => {
    let pending: string | null = null
    try {
      pending = sessionStorage.getItem(PENDING_KEY)
    } catch {}
    if (pending !== 'page') return
    let tries = 0
    const t = setInterval(() => {
      tries++
      const path = window.location.pathname
      if (EDIT_VIEW.test(path)) {
        if (document.querySelector('#field-title')) {
          clearInterval(t)
          runPendingTour()
        }
      } else if (path === '/admin/collections/pages') {
        const link = document.querySelector<HTMLAnchorElement>('table a[href*="/admin/collections/pages/"]')
        if (link) {
          clearInterval(t)
          link.click()
        } else if (tries > 20) {
          clearInterval(t)
          try {
            sessionStorage.removeItem(PENDING_KEY)
          } catch {}
          router.push('/admin/collections/pages/create')
        }
      }
      if (tries > 60) clearInterval(t)
    }, 300)
    return () => clearInterval(t)
  }, [pathname, router])

  // First visit to the dashboard: offer the welcome tour once.
  useEffect(() => {
    if (pathname !== '/admin') return
    try {
      if (localStorage.getItem(SEEN_KEY)) return
    } catch {
      return
    }
    const t = setTimeout(() => {
      if (!document.querySelector('#nav-pages')) return
      startTour('welcome', () => {
        try {
          localStorage.setItem(SEEN_KEY, '1')
        } catch {}
      })
    }, 1500)
    return () => clearTimeout(t)
  }, [pathname])

  const item = (label: string, onClick: () => void) => (
    <button type="button" onClick={onClick} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 14px', background: 'none', border: 0, borderRadius: 6, color: 'inherit', font: 'inherit', cursor: 'pointer' }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--theme-elevation-100)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}>
      {label}
    </button>
  )

  return (
    <>
      {children}
      <div style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 100 }}>
        {open ? (
          <div role="menu" style={{ position: 'absolute', right: 0, bottom: 56, width: 260, padding: 6, borderRadius: 10, background: 'var(--theme-elevation-50)', color: 'var(--theme-text)', border: '1px solid var(--theme-elevation-150)', boxShadow: '0 8px 30px rgba(0,0,0,.35)' }}>
            {item('▶  Take the welcome tour', () => window.dispatchEvent(new CustomEvent('wso-tour', { detail: 'welcome' })))}
            {item('▶  Page editing tour', () => window.dispatchEvent(new CustomEvent('wso-tour', { detail: 'page' })))}
            {item('📖  Open the Help center', () => { setOpen(false); router.push('/admin/help') })}
          </div>
        ) : null}
        <button id="wso-help-button" type="button" aria-label="Help" aria-expanded={open} onClick={() => setOpen((o) => !o)}
          style={{ width: 46, height: 46, borderRadius: '50%', border: 0, background: '#00bcd4', color: '#00181d', fontSize: 24, fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,.4)' }}>
          ?
        </button>
      </div>
    </>
  )
}
