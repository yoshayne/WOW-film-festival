'use client'

import Link from 'next/link'
import { Fragment, useRef, useState } from 'react'
import { Clapperboard, Drama, GraduationCap, Trophy, Users } from 'lucide-react'

const ICONS: Record<string, any> = {
  film: Clapperboard,
  theatre: Drama,
  panels: Users,
  workshops: GraduationCap,
  competitions: Trophy,
}

export type Cat = { id?: string | null; label: string; icon?: string | null; url?: string | null; highlighted?: boolean | null }

/** The row of categories. The glow follows what the visitor hovers, focuses or taps. */
export function CategoryStrip({ items }: { items: Cat[] }) {
  const first = Math.max(0, items.findIndex((i) => i.highlighted))
  const [selected, setSelected] = useState(first)
  const [hover, setHover] = useState<number | null>(null)
  const [page, setPage] = useState(0)
  const scroller = useRef<HTMLDivElement>(null)
  const shown = hover ?? selected

  const onScroll = () => {
    const el = scroller.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setPage(max > 0 ? Math.round((el.scrollLeft / max) * 2) : 0)
  }

  return (
    <div className="cats">
      <div className="wrap">
        <div className="cat-scroll" ref={scroller} onScroll={onScroll} role="tablist" aria-label="Festival categories">
          {items.map((c, i) => {
            const Icon = ICONS[c.icon ?? 'film'] ?? Clapperboard
            const cls = `cat${shown === i ? ' hl' : ''}`
            const common = {
              className: cls,
              onMouseEnter: () => setHover(i),
              onMouseLeave: () => setHover(null),
              onFocus: () => setHover(i),
              onBlur: () => setHover(null),
            }
            const inner = (
              <>
                <Icon />
                <span>{c.label}</span>
              </>
            )
            return (
              <Fragment key={c.id ?? c.label}>
                {i > 0 && <span className="cat-sep" />}
                {c.url ? (
                  <Link href={c.url} {...common} onClick={() => setSelected(i)}>
                    {inner}
                  </Link>
                ) : (
                  <button type="button" role="tab" aria-selected={selected === i} {...common} onClick={() => setSelected(i)}>
                    {inner}
                  </button>
                )}
              </Fragment>
            )
          })}
        </div>
        <div className="cat-dots" aria-hidden>
          {[0, 1, 2].map((d) => (
            <span key={d} className={d === page ? 'on' : ''} />
          ))}
        </div>
      </div>
    </div>
  )
}
