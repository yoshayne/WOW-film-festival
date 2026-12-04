import { ArrowRight, CalendarDays, Clapperboard, Drama, GraduationCap, Ticket, Trophy, Users } from 'lucide-react'
import { Fragment } from 'react'
import { getClient, mediaUrl } from '../../lib'
import { SmartLink } from '../../components/Blocks'
import { GuestCard } from '../../components/GuestCard'

export const dynamic = 'force-dynamic'

const ICONS: Record<string, any> = { film: Clapperboard, theatre: Drama, panels: Users, workshops: GraduationCap, competitions: Trophy }

const DEFAULT_CATS = [
  { label: 'Film Screenings', icon: 'film', url: '/schedule' },
  { label: 'Theatre', icon: 'theatre', url: '/schedule', highlighted: true },
  { label: 'Panels', icon: 'panels', url: '/schedule' },
  { label: 'Workshops', icon: 'workshops', url: '/schedule' },
  { label: 'Competitions', icon: 'competitions', url: '/schedule' },
]

export default async function Home() {
  const payload = await getClient()
  let h: any = {}
  let settings: any = {}
  try {
    h = await payload.findGlobal({ slug: 'home-page', depth: 2 })
    settings = await payload.findGlobal({ slug: 'site-settings' })
  } catch {}

  const v = (x: any, d: string) => (x ? x : d)
  const heroBg = mediaUrl(h.heroImage, 'wide', '/brand/hero-camera.webp')
  const colBg = mediaUrl(h.columbiaImage, 'wide', '/brand/columbia-skyline.webp')
  const cats = h.categories?.length ? h.categories : DEFAULT_CATS
  const guests: any[] = (h.featuredGuests ?? []).filter((g: any) => typeof g === 'object')
  const slots = [0, 1, 2].map((i) => guests[i] ?? null)
  const ticketUrl = settings?.ticketUrl || '/passes'

  return (
    <>
      <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="wrap hero-inner">
          <div className="lockup">
            <img className="mark" src="/brand/wso-mark.webp" alt="WSO" />
            <h1 className="eyebrow">{v(h.eyebrow, 'Theatre, Film & Creative Arts')}</h1>
            <div className="festival-word">{v(h.festivalWord, 'Festival')}</div>
            <div className="cityyear">{v(h.cityYear, 'Columbia, SC 2026')}</div>
          </div>
          <div className="dateblock">
            <p className="dates">{v(h.dates, 'Apr 30 – May 02, 2026')}</p>
            <p className="location">{v(h.location, 'Columbia, South Carolina')}</p>
          </div>
          <p className="tagline">{v(h.tagline, 'A celebration of film, theatre and creative storytelling.')}</p>
          <div className="hero-cta">
            <SmartLink href={ticketUrl} className="btn btn-fill"><Ticket />{v(h.primaryButtonLabel, 'Get your passes')}</SmartLink>
            <SmartLink href={v(h.secondaryButtonUrl, '/schedule')} className="btn btn-line"><CalendarDays />{v(h.secondaryButtonLabel, 'View schedule')}</SmartLink>
          </div>
        </div>
        <div className="cats">
          <div className="wrap">
            {cats.map((c: any, i: number) => {
              const Icon = ICONS[c.icon] ?? Clapperboard
              return (
                <Fragment key={c.id ?? c.label}>
                  {i > 0 && <span className="cat-sep" />}
                  <SmartLink href={c.url || '/schedule'} className={`cat${c.highlighted ? ' hl' : ''}`}>
                    <Icon />
                    {c.label}
                  </SmartLink>
                </Fragment>
              )
            })}
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="wrap">
          <div>
            <h2 className="h2">{v(h.guestsHeading, 'Featured Guests')}</h2>
            <div className="h2-bar" />
            <p>{v(h.guestsText, 'Actors, producers, directors and industry leaders.')}</p>
            <SmartLink href="/guests" className="btn btn-line btn-sm">
              {v(h.guestsButtonLabel, 'Meet the guests')}
              <ArrowRight />
            </SmartLink>
          </div>
          <div className="guest-row">
            {slots.map((g, i) => <GuestCard key={g?.id ?? `empty-${i}`} guest={g} />)}
          </div>
        </div>
      </section>

      <section className="columbia" style={{ backgroundImage: `url(${colBg})` }}>
        <div className="wrap">
          <div className="col-text">
            <h2>{v(h.columbiaHeading, 'Experience Columbia')}</h2>
            <p>{v(h.columbiaText, 'Hotels, dining, and local attractions during the festival.')}</p>
            <SmartLink href={v(h.columbiaButtonUrl, '/experience-columbia')} className="btn btn-line btn-sm">
              {v(h.columbiaButtonLabel, 'Explore Columbia')}
              <ArrowRight />
            </SmartLink>
          </div>
        </div>
      </section>
    </>
  )
}
