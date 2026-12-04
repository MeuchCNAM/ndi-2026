import type { Metadata, Viewport } from 'next'
import { Fraunces, Geist } from 'next/font/google'

import { Suspense } from 'react'

import { AppFrame } from '@/components/layout/app-frame'
import { BottomNav } from '@/components/layout/bottom-nav'
import { MuseeBadge } from '@/components/layout/musee-badge'

import './globals.css'

const geist = Geist({ variable: '--font-geist', subsets: ['latin'] })
// Variable font with its SOFT axis: globals.css turns it up for the round,
// "cute" titles (D-011).
const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  axes: ['SOFT', 'WONK', 'opsz'],
})

export const metadata: Metadata = {
  // Share previews need absolute URLs (#124); the image is app/opengraph-image.png.
  metadataBase: new URL('https://meuch-2026.vercel.app'),
  // No title or description here: each page's own are inherited.
  openGraph: { type: 'website', siteName: 'Munch', locale: 'fr_FR' },
  twitter: { card: 'summary_large_image' },
  title: 'Munch. Le musée vivant des réussites, 2006\u00a0→\u00a02046',
  description: 'Contre l’éco-anxiété, pas des bonnes nouvelles : des preuves que ça marche.',
}

export const viewport: Viewport = {
  // The ground colour (D-015), so the browser chrome matches the page.
  themeColor: '#f7f3ff',
  // Draw under the iOS home indicator; the bottom nav pads itself with
  // env(safe-area-inset-bottom), which is 0 without this.
  viewportFit: 'cover',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  // While the bottom nav shows, scrolling to a focused element leaves room
  // for it (its 70px, the 5px focus ring, and the safe area), so rings aren't cut off.
  return (
    <html
      lang="fr"
      className={`${geist.variable} ${fraunces.variable} h-full antialiased has-data-[slot=bottom-nav]:scroll-pb-[calc(5rem+env(safe-area-inset-bottom))] lg:has-data-[slot=top-nav]:scroll-pt-24 lg:has-data-[slot=top-nav]:scroll-pb-0`}
    >
      <body className="min-h-full">
        <AppFrame>
          <Suspense>
            <BottomNav placement="top" museeBadge={<MuseeBadge />} />
          </Suspense>
          {children}
          {/* After the page, so Tab reaches the page first. Suspense: usePathname
              suspends while prerendering a route with an unknown dynamic param
              (Cache Components); the nav then streams in. */}
          <Suspense>
            <BottomNav museeBadge={<MuseeBadge />} />
          </Suspense>
        </AppFrame>
      </body>
    </html>
  )
}
