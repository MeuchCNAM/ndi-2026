import type { Metadata, Viewport } from 'next'
import { Fraunces, Geist } from 'next/font/google'

import { Suspense } from 'react'

import { AppFrame } from '@/components/layout/app-frame'
import { BottomNav } from '@/components/layout/bottom-nav'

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
  title: 'Ça marche. Le musée vivant des réussites',
  description: 'Contre l’éco-anxiété, pas des bonnes nouvelles : des preuves que ça marche.',
}

export const viewport: Viewport = {
  themeColor: '#0b1033',
  // Draw under the iOS home indicator; the bottom nav pads itself with
  // env(safe-area-inset-bottom), which is 0 without this.
  viewportFit: 'cover',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="fr" className={`${geist.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full">
        <AppFrame>
          {children}
          {/* After the page, so Tab reaches the page first. Suspense: usePathname
              suspends while prerendering a route with an unknown dynamic param
              (Cache Components); the nav then streams in. */}
          <Suspense>
            <BottomNav />
          </Suspense>
        </AppFrame>
      </body>
    </html>
  )
}
