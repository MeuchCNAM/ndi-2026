// First launch (feature 1): the pitch, then « Qu’est-ce qui te fait
// vibrer ? » and the theme chooser. Home sends first-time visitors here;
// « Voir mon wrap du jour » saves the themes and goes home, where it waits.
import type { Metadata } from 'next'

import { ThemeChooser } from '@/components/sections/theme-chooser'

import { Intro } from './_sections/intro'

export const metadata: Metadata = { title: 'Bienvenue · Ça marche.' }

const QUESTION_ID = 'bienvenue-question'

export default function Bienvenue() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-4">
      <Intro questionId={QUESTION_ID} />
      <ThemeChooser labelledBy={QUESTION_ID} submitLabel="Voir mon wrap du jour" pinned />
    </main>
  )
}
