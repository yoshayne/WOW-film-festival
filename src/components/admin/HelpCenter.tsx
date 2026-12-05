'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { FAQ, TOPICS } from './helpContent'

export function HelpCenter() {
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const topics = useMemo(
    () => TOPICS.filter((t) => !needle || [t.title, t.summary, ...t.steps, t.tip ?? ''].join(' ').toLowerCase().includes(needle)),
    [needle],
  )
  const faq = useMemo(() => FAQ.filter((f) => !needle || (f.q + ' ' + f.a).toLowerCase().includes(needle)), [needle])
  const start = (name: string) => window.dispatchEvent(new CustomEvent('wso-tour', { detail: name }))
  const card = { border: '1px solid var(--theme-elevation-150)', borderRadius: 12, background: 'var(--theme-elevation-50)', padding: '4px 20px' } as const
  const btn = { padding: '9px 16px', borderRadius: 8, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-elevation-0)', color: 'var(--theme-text)', font: 'inherit', fontWeight: 600, cursor: 'pointer' } as const

  return (
    <div style={{ maxWidth: 860, paddingBottom: 60 }}>
      <h1 style={{ marginBottom: 6 }}>Help center</h1>
      <p style={{ margin: '0 0 20px' }}>Step-by-step guides for everything you can change on the website.</p>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
        <button type="button" style={{ ...btn, background: '#00bcd4', color: '#00181d', border: 0 }} onClick={() => start('welcome')}>▶ Welcome tour</button>
        <button type="button" style={btn} onClick={() => start('page')}>▶ Page editing tour</button>
      </div>

      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search help… (try “image”, “menu”, “publish”)" aria-label="Search help"
        style={{ width: '100%', padding: '12px 14px', fontSize: 16, borderRadius: 8, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-input-bg)', color: 'var(--theme-text)', marginBottom: 24 }} />

      <h2>How do I…</h2>
      <div style={{ display: 'grid', gap: 12, marginBottom: 32 }}>
        {topics.map((t) => (
          <details key={t.id} style={card}>
            <summary style={{ cursor: 'pointer', padding: '14px 0', fontWeight: 700, fontSize: 17 }}>{t.title}</summary>
            <p style={{ margin: '0 0 10px' }}>{t.summary}</p>
            <ol style={{ margin: '0 0 12px', paddingLeft: 22, lineHeight: 1.55 }}>
              {t.steps.map((s, i) => <li key={i} style={{ marginBottom: 6 }}>{s}</li>)}
            </ol>
            {t.tip ? <p style={{ margin: '0 0 12px' }}><strong>Tip:</strong> {t.tip}</p> : null}
            {t.go ? <p style={{ margin: '0 0 16px' }}><Link href={t.go.href} style={{ fontWeight: 700 }}>{t.go.label} →</Link></p> : null}
          </details>
        ))}
        {!topics.length ? <p>No guides match “{q}”.</p> : null}
      </div>

      <h2>Common questions</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {faq.map((f) => (
          <details key={f.q} style={card}>
            <summary style={{ cursor: 'pointer', padding: '14px 0', fontWeight: 700 }}>{f.q}</summary>
            <p style={{ margin: '0 0 16px', lineHeight: 1.55 }}>{f.a}</p>
          </details>
        ))}
        {!faq.length ? <p>No questions match “{q}”.</p> : null}
      </div>

      <p style={{ marginTop: 32, opacity: 0.8 }}>Still stuck? Tell the web administrator what you were trying to do and what you saw on the screen.</p>
    </div>
  )
}
