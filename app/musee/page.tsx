// Mon musée (#11, feature 4): the projects the user follows, each with its
// next step and its « Nouvelle étape ». A list, so it scrolls; from md
// (#133) a timeline, filters and a grid of cards. The page is a
// Server Component; the list reads the saved state (D-009) on the client.
import type { Metadata } from 'next'

import { Header } from './_sections/header'
import { MuseumList } from './_sections/museum-list'
import { Stats } from './_sections/stats'

export const metadata: Metadata = { title: 'Mon musée · Munch' }

export default function Musee() {
  return (
    <main className="page-wide flex flex-1 flex-col gap-5 pb-12 md:gap-6">
      {/* From md the figures sit beside the title (#133). */}
      <div className="flex flex-col md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-x-6 md:gap-y-4">
        <Header />
        <Stats />
      </div>
      <MuseumList />
    </main>
  )
}
