import { LivePreviewRefresh } from '../../components/LivePreviewRefresh'
import type { Metadata } from 'next'
import '@fontsource-variable/montserrat'
import '@fontsource-variable/source-sans-3'
import './globals.css'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { DEFAULT_NAV, DEFAULT_SHARE_IMAGE, getClient, getOrigin } from '../../lib'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
  metadataBase: new URL(await getOrigin()),
  title: 'WSO TV & Film Festival – Columbia, SC',
  description: 'A celebration of film, television and creative storytelling. Columbia, South Carolina.',
  openGraph: {
    type: 'website',
    siteName: 'WSO TV & Film Festival',
    images: [{ url: DEFAULT_SHARE_IMAGE, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: [DEFAULT_SHARE_IMAGE] },
  }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  let settings: any = {}
  try {
    settings = await (await getClient()).findGlobal({ slug: 'site-settings' })
  } catch {}
  const nav = settings?.navLinks?.length ? settings.navLinks : DEFAULT_NAV
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Scales the whole page up on large screens so the layout grows with the window */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){function f(){var w=document.documentElement.clientWidth;var z=w>1200?Math.min(w/1200,2.4):1;document.documentElement.style.setProperty('--z',z)}f();addEventListener('resize',f)})()",
          }}
        />
      </head>
      <body style={{ margin: 0, background: '#02070b' }}>
        <div className="site">
          <LivePreviewRefresh />
          <Header items={nav} />
          <main>{children}</main>
          <Footer tagline={settings?.footerTagline} social={settings?.social} />
        </div>
      </body>
    </html>
  )
}
