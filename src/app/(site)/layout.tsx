import type { Metadata } from 'next'
import '@fontsource-variable/montserrat'
import '@fontsource-variable/source-sans-3'
import './globals.css'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { DEFAULT_NAV, getClient } from '../../lib'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'WSO Theatre, Film & Creative Arts Festival – Columbia, SC',
  description: 'A celebration of film, theatre and creative storytelling. Columbia, South Carolina.',
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  let settings: any = {}
  try {
    settings = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const nav = settings?.navLinks?.length ? settings.navLinks : DEFAULT_NAV
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#02070b' }}>
        <div className="site">
          <Header items={nav} />
          <main>{children}</main>
          <Footer tagline={settings?.footerTagline} social={settings?.social} />
        </div>
      </body>
    </html>
  )
}
