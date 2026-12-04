import Link from 'next/link'
import { getClient, mediaUrl } from '../../../lib'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Schedule – WSO TV & Film Festival' }

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'film', label: 'Film Screenings' },
  { key: 'theatre', label: 'Theatre' },
  { key: 'panels', label: 'Panels' },
  { key: 'workshops', label: 'Workshops' },
  { key: 'competitions', label: 'Competitions' },
]
const LABEL: Record<string, string> = Object.fromEntries(FILTERS.map((f) => [f.key, f.label]))
const TZ = 'America/New_York' // Columbia, SC

const dayKey = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d)
const dayLabel = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'long', month: 'long', day: 'numeric' }).format(d)
const timeLabel = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }).format(d)

export default async function SchedulePage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const active = FILTERS.some((f) => f.key === category) ? category! : 'all'
  const payload = await getClient()
  const where: any = { published: { equals: true } }
  if (active !== 'all') where.category = { equals: active }
  const { docs } = await payload.find({ collection: 'events', where, sort: 'startAt', limit: 500, depth: 1 })

  const days = new Map<string, { label: string; items: any[] }>()
  for (const e of docs as any[]) {
    const d = new Date(e.startAt)
    const k = dayKey(d)
    if (!days.has(k)) days.set(k, { label: dayLabel(d), items: [] })
    days.get(k)!.items.push(e)
  }

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Schedule</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          <p>Screenings, panels, workshops and more. Times are Eastern.</p>
        </div>
      </div>
      <div className="wrap blocks">
        <div className="filters">
          {FILTERS.map((f) => (
            <Link key={f.key} href={f.key === 'all' ? '/schedule' : `/schedule?category=${f.key}`} className={`pill${active === f.key ? ' on' : ''}`}>
              {f.label}
            </Link>
          ))}
        </div>
        {days.size === 0 ? (
          <p className="empty">The schedule will be announced soon.</p>
        ) : (
          [...days.entries()].map(([k, day]) => (
            <section className="day" key={k}>
              <h2>{day.label}</h2>
              {day.items.map((e) => {
                const start = new Date(e.startAt)
                const img = mediaUrl(e.image, 'card')
                return (
                  <article className="event" key={e.id}>
                    <div className="ev-time">
                      {timeLabel(start)}
                      {e.endAt ? <><br />– {timeLabel(new Date(e.endAt))}</> : null}
                    </div>
                    <div>
                      <h3 className="ev-title">{e.title}</h3>
                      <div>
                        <span className="ev-tag">{LABEL[e.category] ?? e.category}</span>
                        {e.location ? <span className="ev-loc">{e.location}</span> : null}
                      </div>
                      {e.description ? <p className="ev-desc">{e.description}</p> : null}
                    </div>
                    {img ? <img className="ev-img" src={img} alt={e.title} /> : <span />}
                  </article>
                )
              })}
            </section>
          ))
        )}
      </div>
    </>
  )
}
