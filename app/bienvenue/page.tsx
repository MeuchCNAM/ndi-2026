// First launch, step 1 of 2 (#82): what the app is, and one button to step 2
// (/bienvenue/themes), where the themes are chosen. Home sends first-time
// visitors here. Two routes, so the browser's back button walks the steps.
// From `md` it fills the window (`data-frame="wide"`, #137) in the shared
// `page-wide` container (D-023): stacked on a tablet, split on a desktop (#129).
import type { Metadata } from 'next'

import { Intro } from './_sections/intro'

export const metadata: Metadata = { title: 'Bienvenue · Munch' }

export default function Bienvenue() {
  return (
    <main
      data-frame="wide"
      className="flex flex-1 flex-col gap-6 px-6 md:page-wide md:gap-0 md:px-0 max-md:short:gap-3 max-md:short:px-4 max-md:shorter:gap-2"
    >
      <Intro />
    </main>
  )
}
