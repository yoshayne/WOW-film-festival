import { mediaUrl } from '../lib'

export function SponsorTile({ sponsor, mono = false }: { sponsor: any; mono?: boolean }) {
  const src = mediaUrl(sponsor.logo, 'logo')
  if (!src) return null
  const img = <img src={src} alt={sponsor.name} loading="lazy" />
  const cls = mono ? 'sp-mono' : `sp-tile tier-${sponsor.tier}${sponsor.logoIsLight ? ' dark' : ''}`
  return sponsor.websiteUrl ? (
    <a className={cls} href={sponsor.websiteUrl} target="_blank" rel="noreferrer" title={sponsor.name}>
      {img}
    </a>
  ) : (
    <div className={cls} title={sponsor.name}>
      {img}
    </div>
  )
}
