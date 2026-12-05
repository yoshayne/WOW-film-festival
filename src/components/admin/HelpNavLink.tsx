'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** "Help" link at the bottom of the admin's left menu. */
export function HelpNavLink() {
  const active = usePathname() === '/admin/help'
  return (
    <Link id="nav-help" href="/admin/help" className={`nav__link${active ? ' active' : ''}`} style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
      <span aria-hidden>📖</span> Help &amp; tour
    </Link>
  )
}
