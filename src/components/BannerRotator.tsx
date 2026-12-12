'use client'

import { useEffect, useState } from 'react'

/** Messages that slowly fade in and out, one at a time. The first one is shown without motion if the visitor prefers reduced motion. */
export function BannerRotator({ messages, every = 4200 }: { messages: string[]; every?: number }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (messages.length < 2) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % messages.length), every)
    return () => clearInterval(t)
  }, [messages.length, every])
  return (
    <span className="bn-rotor" aria-live="off">
      {messages.map((m, n) => (
        <span key={n} className={`bn-msg${n === i ? ' on' : ''}`} aria-hidden={n !== i}>{m}</span>
      ))}
    </span>
  )
}
