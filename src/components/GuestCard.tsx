import Link from 'next/link'
import { mediaUrl } from '../lib'

export function GuestCard({ guest, showRole = false }: { guest: any; showRole?: boolean }) {
  const photo = mediaUrl(guest?.photo, 'card')
  const name = guest?.name ?? 'Guest name'
  const inner = (
    <>
      {photo ? (
        <img className="photo" src={photo} alt={name} />
      ) : (
        <svg className="sil" viewBox="0 0 200 215" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <rect width="200" height="215" fill="#b9bbc0" />
          <circle cx="100" cy="76" r="38" fill="#5b5d62" />
          <path d="M18 215c0-52 36-78 82-78s82 26 82 78Z" fill="#5b5d62" />
        </svg>
      )}
      <div className="gname">
        {name}
        {showRole && guest?.title ? <span className="grole">{guest.title}</span> : null}
      </div>
    </>
  )
  return guest?.slug ? (
    <Link href={`/guests/${guest.slug}`} className="gcard">{inner}</Link>
  ) : (
    <div className="gcard">{inner}</div>
  )
}
