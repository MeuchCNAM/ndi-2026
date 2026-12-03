// Change one's themes later (feature 1: « changeable at any time »): the
// first-launch chooser, prefilled, with a way back home that saves nothing.
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { ThemeChooser } from '@/components/sections/theme-chooser'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Mes thèmes · Ça marche.' }

const TITLE_ID = 'themes-title'

export default function Themes() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-4">
      <header className="flex flex-col items-start gap-3 pt-4">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/">
            <ArrowLeft aria-hidden />
            Retour
          </Link>
        </Button>
        <h1
          id={TITLE_ID}
          className="font-heading text-4xl/tight font-black tracking-tight text-balance"
        >
          Mes thèmes
        </h1>
        <p className="text-base/snug text-muted-foreground">
          Choisis ce qui te fait vibrer&nbsp;: ton wrap du jour vient de là.
        </p>
      </header>
      <ThemeChooser labelledBy={TITLE_ID} submitLabel="Enregistrer" />
    </main>
  )
}
