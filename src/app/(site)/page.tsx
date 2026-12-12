import { ArrowRight, CalendarDays, Ticket } from 'lucide-react'
import type { Metadata } from 'next'
import { getClient, mediaUrl, shareMetadata, submissionsOpen } from '../../lib'
import { SmartLink } from '../../components/Blocks'
import { GuestCard } from '../../components/GuestCard'
import { CategoryStrip } from '../../components/CategoryStrip'
import { Scroller } from '../../components/Scroller'
import { SponsorTile } from '../../components/SponsorTile'

export const dynamic = 'force-dynamic'

const DEFAULT_CATS = [
  { label: 'Film Screenings', icon: 'film', highlighted: true },
  { label: 'Panels', icon: 'panels' },
  { label: 'Workshops', icon: 'workshops' },
  { label: 'Competitions', icon: 'competitions' },
]

export async function generateMetadata(): Promise<Metadata> {
  let h: any = {}
  try {
    h = await (await getClient()).findGlobal({ slug: 'home-page', depth: 1 })
  } catch {}
  return shareMetadata({
    title: 'WSO TV & Film Festival – Columbia, SC · April 22–25, 2027',
    description: h?.shareDescription || h?.tagline || 'A celebration of film, television and creative storytelling. Columbia, South Carolina.',
    image: mediaUrl(h?.shareImage, undefined, undefined),
    path: '/',
  })
}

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
  // Every guest is a featured guest. Guests picked in Home Page → Featured guests come first, then the rest in the order they were added.
  const guests: any[] = (h.featuredGuests ?? []).filter((g: any) => typeof g === 'object')
  try {
    const all = await payload.find({ collection: 'guests', sort: 'createdAt', limit: 60, depth: 1 })
    for (const g of all.docs as any[]) {
      if (!guests.some((x) => x.id === g.id)) guests.push(g)
    }
  } catch {}
  const shownGuests = guests
  const scrolling = shownGuests.length > 3 // more than 3 guests → the row glides on its own
  const emptySlots = Math.max(0, 3 - shownGuests.length) // kept as blank space so the row keeps its layout
  const ticketUrl = settings?.ticketUrl || '/passes'
  const subsOpen = submissionsOpen(settings)

  let sponsors: any[] = []
  if (h.showSponsors !== false) {
    try {
      const res = await payload.find({
        collection: 'sponsors',
        where: { and: [{ published: { equals: true } }, { year: { equals: settings?.festivalYear || 2027 } }] },
        sort: 'sortOrder',
        limit: 10,
        depth: 1,
      })
      const order = ['presenting', 'gold', 'silver', 'bronze', 'community', 'media']
      sponsors = (res.docs as any[]).sort((a, b) => order.indexOf(a.tier) - order.indexOf(b.tier))
    } catch {}
  }

  return (
    <>
      <section className="hero">
        <div className="hero-top" style={{ backgroundImage: `url(${heroBg})` }}>
          <div className="wrap hero-inner">
            <div className="hero-col">
            <div className="hero-text">
            <div className="lockup">
              <img className="mark" src="/brand/wso-mark.webp" alt="WSO" />
              <h1 className="eyebrow">{v(h.eyebrow, 'TV & Film')}</h1>
              <div className="festival-word">{v(h.festivalWord, 'Festival')}</div>
              <div className="cityyear">{v(h.cityYear, 'Columbia, SC 2027')}</div>
            </div>
            <div className="dateblock">
              <p className="dates">{v(h.dates, 'Apr 22 – 25, 2027')}</p>
              <p className="location">{v(h.location, 'Columbia, South Carolina')}</p>
            </div>
            <p className="tagline">{v(h.tagline, 'A celebration of film, television and creative storytelling.')}</p>
            </div>
            <div className="hero-cta">
              <SmartLink href={ticketUrl} className="btn btn-fill"><Ticket />{v(h.primaryButtonLabel, 'Get your passes')}</SmartLink>
              <SmartLink href={v(h.secondaryButtonUrl, '/schedule')} className="btn btn-line"><CalendarDays />{v(h.secondaryButtonLabel, 'View schedule')}</SmartLink>
            </div>
            </div>
          </div>
        </div>
        <CategoryStrip items={cats} />
      </section>

      {h.showSubmissionsBanner !== false ? (
        <section className="sub-banner">
          <div className="wrap sub-banner-in">
            <p>
              {subsOpen
                ? v(h.bannerOpenText, 'Submissions are open! Early deadline Jan 14.')
                : v(h.bannerSoonText, 'Film submissions are opening soon.')}
            </p>
            <SmartLink href="/film-submissions" className="btn btn-fill btn-sm">
              {subsOpen ? 'Submit your film' : 'Get notified'}
              <ArrowRight />
            </SmartLink>
          </div>
        </section>
      ) : null}

      <section className="featured">
        <div className="wrap">
          <div>
            <h2 className="h2">{v(h.guestsHeading, 'Featured Guests')}</h2>
            <div className="h2-bar" />
            <p>{v(h.guestsText, 'Actors, producers, directors and industry leaders.')}</p>
            <SmartLink href="/guests" className="btn btn-line btn-sm guests-btn">
              {v(h.guestsButtonLabel, 'Meet the guests')}
              <ArrowRight />
            </SmartLink>
          </div>
          {scrolling ? (
            <div className="guest-marquee" style={{ ['--dur' as any]: `${shownGuests.length * 6}s` }}>
              <div className="gm-track">
                {shownGuests.map((g) => <div className="gm-item" key={g.id}><GuestCard guest={g} /></div>)}
                {shownGuests.map((g) => <div className="gm-item" key={`dup-${g.id}`} aria-hidden="true" {...({ inert: true } as any)}><GuestCard guest={g} /></div>)}
              </div>
            </div>
          ) : (
          <Scroller>
            {shownGuests.map((g) => <GuestCard key={g.id} guest={g} />)}
            {shownGuests.length === 0 ? <p className="guests-soon">Guests will be announced soon.</p> : null}
            {shownGuests.length > 0 && emptySlots > 0 ? (
              <div className="gcard gcard-more"><span>More to come…</span></div>
            ) : null}
            {shownGuests.length > 0 ? Array.from({ length: Math.max(0, emptySlots - 1) }, (_, i) => <div key={`space-${i}`} className="gcard-spacer" aria-hidden="true" />) : null}
          </Scroller>
          )}
        </div>
      </section>

      <section className="columbia" style={{ backgroundImage: `url(${colBg})` }}>
        <div className="wrap">
          <div className="col-text">
            <div className="col-copy">
              <h2>{v(h.columbiaHeading, 'Experience Columbia')}</h2>
              <p>{v(h.columbiaText, 'Hotels, dining, and local attractions during the festival.')}</p>
            </div>
            <SmartLink href={v(h.columbiaButtonUrl, '/experience-columbia')} className="btn btn-line btn-sm">
              {v(h.columbiaButtonLabel, 'Explore Columbia')}
              <ArrowRight />
            </SmartLink>
          </div>
        </div>
      </section>

      {sponsors.length > 0 && (
        <section className="sponsors-strip">
          <div className="wrap">
            <h2 className="strip-title">{v(h.sponsorsHeading, 'Our Sponsors & Partners')}</h2>
            <div className="sp-grid">
              {sponsors.map((sp) => <SponsorTile key={sp.id} sponsor={sp}  />)}
            </div>
            <SmartLink href="/sponsors" className="strip-link">See all sponsors <ArrowRight /></SmartLink>
          </div>
        </section>
      )}
    </>
  )
}
