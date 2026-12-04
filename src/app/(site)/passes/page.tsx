import { Check } from 'lucide-react'
import { getClient } from '../../../lib'
import { SmartLink } from '../../../components/Blocks'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Passes – WSO TV & Film Festival' }

export default async function PassesPage() {
  const payload = await getClient()
  let settings: any = {}
  try {
    settings = await payload.findGlobal({ slug: 'site-settings' })
  } catch {}
  const year = settings?.festivalYear || 2027
  const { docs } = await payload.find({
    collection: 'passes',
    where: { and: [{ published: { equals: true } }, { year: { equals: year } }] },
    sort: 'sortOrder',
    limit: 24,
  })
  const ticketUrl = settings?.ticketUrl || '/contact'
  const intro = settings?.passesIntro || 'Choose the pass that fits how you want to experience the festival.'

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Passes</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          <p>{intro}</p>
        </div>
      </div>
      <div className="wrap blocks">
        {docs.length === 0 ? (
          <p className="empty">Passes for {year} will be available soon.</p>
        ) : (
          <div className="pass-grid">
            {(docs as any[]).map((p) => {
              const unavailable = p.status === 'soldout' || p.status === 'soon'
              return (
                <article key={p.id} className={`pass${p.highlighted ? ' hl' : ''}${unavailable ? ' off' : ''}`}>
                  {p.badge ? <span className="pass-badge">{p.badge}</span> : null}
                  <h2 className="pass-name">{p.name}</h2>
                  <div className="pass-price">
                    <span>{p.price}</span>
                    {p.priceNote ? <small>{p.priceNote}</small> : null}
                  </div>
                  {p.description ? <p className="pass-desc">{p.description}</p> : null}
                  {p.features?.length ? (
                    <ul className="pass-list">
                      {p.features.map((f: any) => (
                        <li key={f.id ?? f.text}><Check />{f.text}</li>
                      ))}
                    </ul>
                  ) : null}
                  {unavailable ? (
                    <span className="btn btn-line pass-btn disabled">{p.status === 'soldout' ? 'Sold out' : 'Coming soon'}</span>
                  ) : (
                    <SmartLink href={p.buttonUrl || ticketUrl} className={`btn pass-btn ${p.highlighted ? 'btn-fill' : 'btn-line'}`}>
                      {p.buttonLabel || 'Get this pass'}
                    </SmartLink>
                  )}
                </article>
              )
            })}
          </div>
        )}
        {settings?.passesNote ? <p className="pass-note">{settings.passesNote}</p> : null}
      </div>
    </>
  )
}
