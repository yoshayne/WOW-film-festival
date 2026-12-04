'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/** Guest cards row. On phones it scrolls sideways with arrow buttons (only when there is more to see). */
export function Scroller({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [can, setCan] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => setCan(el.scrollWidth > el.clientWidth + 4)
    check()
    const ro = new ResizeObserver(check)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const by = (dir: number) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }

  return (
    <div className="scroller">
      <button type="button" className={`sc-btn l${can ? ' show' : ''}`} aria-label="Previous guests" onClick={() => by(-1)}>
        <ChevronLeft />
      </button>
      <div className="guest-row" ref={ref}>
        {children}
      </div>
      <button type="button" className={`sc-btn r${can ? ' show' : ''}`} aria-label="Next guests" onClick={() => by(1)}>
        <ChevronRight />
      </button>
    </div>
  )
}
