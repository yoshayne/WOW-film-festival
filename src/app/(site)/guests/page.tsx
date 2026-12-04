import { getClient } from '../../../lib'
import { GuestCard } from '../../../components/GuestCard'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Guests – WSO TV & Film Festival' }

export default async function GuestsPage() {
  const payload = await getClient()
  const { docs } = await payload.find({ collection: 'guests', depth: 1, limit: 200, sort: 'name' })
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Guests</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          <p>Actors, producers, directors and industry leaders joining the festival.</p>
        </div>
      </div>
      <div className="wrap blocks">
        {docs.length ? (
          <div className="guest-grid">{docs.map((g: any) => <GuestCard key={g.id} guest={g} showRole />)}</div>
        ) : (
          <p className="empty">Guests will be announced soon.</p>
        )}
      </div>
    </>
  )
}
