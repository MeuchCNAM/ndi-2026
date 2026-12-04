// First launch, step 2 of 2 (#82): the subject's question, the eight theme
// chips and the button that saves them and goes home. A way back to step 1
// and the step mark; nothing else. The question bounces in, then the chips
// pop one by one (D-016, at rest under reduced motion).
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { ThemeChooser } from '@/components/sections/theme-chooser'
import { Button } from '@/components/ui/button'

import { StepMark } from '../_components/step-mark'
import { themesStep } from './_content/question'

export const metadata: Metadata = { title: 'Tes thèmes · Munch' }

const QUESTION_ID = 'bienvenue-question'

export default function BienvenueThemes() {
  return (
    <main className="flex flex-1 flex-col gap-5 px-6 short:gap-3 short:px-4">
      <div className="flex items-center justify-between pt-3 short:pt-1">
        <Button asChild variant="ghost" size="sm" className="-ml-4">
          <Link href="/bienvenue">
            <ArrowLeft aria-hidden />
            Retour
          </Link>
        </Button>
        <StepMark step={2} />
      </div>
      <h1
        id={QUESTION_ID}
        className="font-heading text-5xl/none font-black tracking-tight text-balance motion-safe:animate-bounce-in short:text-4xl/none [@media(min-height:800px)]:text-6xl/none"
      >
        <span className="whitespace-nowrap">{themesStep.questionLead}</span>
        {themesStep.questionRest}
      </h1>
      <ThemeChooser labelledBy={QUESTION_ID} submitLabel={themesStep.submit} pinned entrance />
    </main>
  )
}
