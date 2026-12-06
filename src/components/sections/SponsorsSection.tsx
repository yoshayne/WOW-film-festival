import { getClient } from '../../lib'
import { SponsorTile } from '../SponsorTile'
import { TIERS } from '../../collections/Sponsors'

export async function SponsorsSection({ block }: { block?: any }) {
  const payload = await getClient()
  let settings: any = {}
  try {
    settings = await payload.findGlobal({ slug: 'site-settings' })
  } catch {}
  const year = settings?.festivalYear || 2027
  const { docs } = await payload.find({
    collection: 'sponsors',
    where: { and: [{ published: { equals: true } }, { year: { equals: year } }] },
    sort: 'sortOrder',
    limit: 300,
    depth: 1,
  })
  const groups = TIERS.map((t) => ({ ...t, items: (docs as any[]).filter((s) => s.tier === t.value) })).filter((g) => g.items.length)

  return (
    <section>
      {block?.heading ? <h2>{block.heading}</h2> : null}
      {groups.length === 0 ? (
        <p className="empty">Our {year} sponsors will be announced soon.</p>
      ) : (
        groups.map((g) => (
          <section className="tier-block" key={g.value}>
            <h2 className="tier-title">{g.label}{g.items.length > 1 && g.value !== 'media' && g.value !== 'community' ? 's' : ''}</h2>
            <div className="sp-grid">
              {g.items.map((s) => <SponsorTile key={s.id} sponsor={s} />)}
            </div>
          </section>
        ))
      )}
    </section>
  )
}
