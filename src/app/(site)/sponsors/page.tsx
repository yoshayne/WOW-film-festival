import { getClient } from '../../../lib'
import { SmartLink } from '../../../components/Blocks'
import { SponsorTile } from '../../../components/SponsorTile'
import { TIERS } from '../../../collections/Sponsors'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Sponsors – WSO TV & Film Festival' }

export default async function SponsorsPage() {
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
  const groups = TIERS.map((t) => ({
    ...t,
    items: (docs as any[]).filter((s) => s.tier === t.value),
  })).filter((g) => g.items.length)

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Sponsors &amp; Partners</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          <p>Thank you to the organizations that make the festival possible.</p>
        </div>
      </div>
      <div className="wrap blocks">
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
        <div className="cta-block">
          <h2>Become a sponsor</h2>
          <p>Partner with the WSO TV &amp; Film Festival and put your brand in front of filmmakers, storytellers and audiences.</p>
          <SmartLink href={settings?.sponsorInquiryUrl || '/contact?topic=sponsorship'} className="btn btn-fill">Get in touch</SmartLink>
        </div>
      </div>
    </>
  )
}
