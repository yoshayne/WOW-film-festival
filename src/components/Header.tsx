'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

export type NavItem = { label: string; url?: string | null; children?: { label: string; url: string }[] | null }

export function Header({ items }: { items: NavItem[] }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const isActive = (it: NavItem) =>
    (it.url ? (it.url === '/' ? path === '/' : path.startsWith(it.url)) : false) ||
    Boolean(it.children?.some((c) => path.startsWith(c.url)))

  return (
    <header className="hdr">
      <div className="wrap">
        <Link href="/" className="hdr-logo" aria-label="WOW Studio One – home">
          <img src="/brand/wowstudioone-logo.png" alt="WOW Studio One" />
        </Link>
        <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
        <nav className={`nav${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          {items.map((it) => (
            <div className="nav-item" key={it.label}>
              {it.url ? (
                <Link href={it.url} className={`nav-link${isActive(it) ? ' active' : ''}`}>
                  {it.label}
                  {it.children?.length ? <ChevronDown /> : null}
                </Link>
              ) : (
                <span className={`nav-link${isActive(it) ? ' active' : ''}`} tabIndex={0}>
                  {it.label}
                  {it.children?.length ? <ChevronDown /> : null}
                </span>
              )}
              {it.children?.length ? (
                <div className="nav-drop">
                  {it.children.map((c) => (
                    <Link key={c.url} href={c.url}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
      </div>
    </header>
  )
}
