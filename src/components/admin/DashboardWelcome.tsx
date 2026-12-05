'use client'

import Link from 'next/link'

/** Friendly banner at the top of the admin dashboard. */
export function DashboardWelcome() {
  const start = (name: string) => window.dispatchEvent(new CustomEvent('wso-tour', { detail: name }))
  const btn = { padding: '9px 16px', borderRadius: 8, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-elevation-0)', color: 'var(--theme-text)', font: 'inherit', fontWeight: 600, cursor: 'pointer', textDecoration: 'none', display: 'inline-block' } as const
  return (
    <div style={{ margin: '0 0 28px', padding: '22px 24px', borderRadius: 12, border: '1px solid var(--theme-elevation-150)', background: 'var(--theme-elevation-50)' }}>
      <h2 style={{ margin: '0 0 6px' }}>Welcome to the WSO TV &amp; Film Festival admin</h2>
      <p style={{ margin: '0 0 16px', maxWidth: 640 }}>New here? Take a one-minute tour, or open the Help center for step-by-step guides to everything you can change on the website.</p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" style={{ ...btn, background: '#00bcd4', color: '#00181d', border: 0 }} onClick={() => start('welcome')}>▶ Take the welcome tour</button>
        <button type="button" style={btn} onClick={() => start('page')}>▶ Page editing tour</button>
        <Link href="/admin/help" style={btn}>📖 Open the Help center</Link>
      </div>
    </div>
  )
}
