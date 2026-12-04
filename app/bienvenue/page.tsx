// First launch, step 1 of 2 (#82): what the app is, and one button to step 2
// (/bienvenue/themes), where the themes are chosen. Home sends first-time
// visitors here. Two routes, so the browser's back button walks the steps.
import type { Metadata } from 'next'

import { Intro } from './_sections/intro'

export const metadata: Metadata = { title: 'Bienvenue · Ça marche.' }

export default function Bienvenue() {
  return (
    <main className="flex flex-1 flex-col gap-6 px-6 short:gap-3 short:px-4">
      <Intro />
    </main>
  )
}
