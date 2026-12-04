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
import { Wordmark } from '../_components/wordmark'
import { themesStep } from './_content/question'

export const metadata: Metadata = { title: 'Tes thèmes · Munch' }

const QUESTION_ID = 'bienvenue-question'

export default function BienvenueThemes() {
  return (
    // data-frame="wide" (#137): no nav here, so the screen asks for the window.
    <main
      data-frame="wide"
      className="page-wide flex flex-1 flex-col gap-5 px-6 md:px-0 lg:gap-6 short:gap-3 short:px-4"
    >
      {/* md:pt-6 puts the 44px row's centre where step 1's header (py-7 around
          the wordmark) has it, so the wordmark doesn't jump between the steps. */}
      <div className="flex items-center justify-between pt-3 md:pt-6 short:pt-1">
        <div className="flex items-center md:gap-5">
          <Wordmark />
          <Button asChild variant="ghost" size="sm" className="-ml-4 md:ml-0">
            <Link href="/bienvenue">
              <ArrowLeft aria-hidden />
              Retour
            </Link>
          </Button>
        </div>
        <StepMark step={2} />
      </div>
      <ThemeChooser
        intro={
          <>
            {/* The margins keep the phone's 20px (12px short) under the question: the chooser's gap is 16px. */}
            <h1
              id={QUESTION_ID}
              className="font-heading text-5xl/none font-black tracking-tight text-balance motion-safe:animate-bounce-in max-md:mb-1 md:text-7xl/none @5xl:text-6xl/none @6xl:text-7xl/none max-md:short:-mb-1 max-md:short:text-4xl/none max-md:[@media(min-height:800px)]:text-6xl/none"
            >
              <span className="whitespace-nowrap">{themesStep.questionLead}</span>
              {themesStep.questionRest}
            </h1>
            <p className="mt-3.5 hidden text-lg/snug text-muted-foreground md:block @5xl:mt-5">
              {themesStep.introLead}
              <span className="hidden @5xl:inline">{themesStep.introDesktop}</span>.
            </p>
          </>
        }
        labelledBy={QUESTION_ID}
        submitLabel={themesStep.submit}
        pinned
        entrance
      />
    </main>
  )
}
