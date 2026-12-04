type Social = { instagram?: string | null; facebook?: string | null; youtube?: string | null; linkedin?: string | null }

const paths = {
  instagram:
    'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.2-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z',
  facebook:
    'M12 2a10 10 0 1 0 1.2 19.9v-7H10.7V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2Z',
  youtube:
    'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z',
  linkedin:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.700V21h-4V9.5Z',
} as const

export function Footer({ tagline, social }: { tagline?: string | null; social?: Social | null }) {
  const links = (Object.keys(paths) as (keyof typeof paths)[])
    .map((k) => ({ k, href: social?.[k] || '#' }))
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-left">
          <img src="/brand/wso-mark.webp" alt="WSO" />
          <span className="ftr-div" />
          <div className="ftr-tag">{tagline || 'A creative community\nfor film, theatre and culture'}</div>
        </div>
        <div className="social">
          {links.map(({ k, href }) => (
            <a key={k} href={href} aria-label={k} target={href === '#' ? undefined : '_blank'} rel="noreferrer">
              <svg viewBox="0 0 24 24"><path d={paths[k]} /></svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
