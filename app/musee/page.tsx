// Mon musée (#11, feature 4): the projects the user follows, each with its
// next step and its « Nouvelle étape ». A list, so it scrolls. The page is a
// Server Component; the list reads the saved state (D-009) on the client.
import type { Metadata } from 'next'

import { Header } from './_sections/header'
import { MuseumList } from './_sections/museum-list'

export const metadata: Metadata = { title: 'Mon musée · Munch' }

export default function Musee() {
  return (
    <main className="page-wide flex flex-1 flex-col gap-5 pb-12">
      <Header />
      <MuseumList />
    </main>
  )
}
