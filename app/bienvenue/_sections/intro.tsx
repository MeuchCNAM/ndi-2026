// Step 1 of first launch (#82): the fanned wrap, « Bienvenue » huge, what the
// app is in a lead and two lines, then one button to step 2. It opens like a
// wrap (D-016): the cards land, the title bounces in letter by letter, the
// words rise under it, all at rest by about 1.2 s and still under reduced
// motion. One screen from 360×640 up (`short:` steps down under 700px tall).
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { ColorDot } from '@/components/ui/color-dot'
import { cn } from '@/lib/utils'

import { StepMark } from '../_components/step-mark'
import { intro } from '../_content/intro'
import { WrapFan } from './wrap-fan'

/** The title's first letter lands after the front card; then one every LETTER_STEP ms. */
const TITLE_AT = 240
const LETTER_STEP = 35
const DOTS = ['bg-blue', 'bg-lilac'] as const

const at = (ms: number) => ({ animationDelay: `${ms}ms` })

export function Intro() {
  const { title, brand, lead, lines, next } = intro
  const afterTitle = TITLE_AT + title.length * LETTER_STEP
  return (
    <>
      <StepMark step={1} className="self-end pt-5 short:pt-3" />
      {/* The fan takes the screen's slack, centred in it, so a tall phone
          gets a bigger picture rather than a gap above the button. */}
      <div className="grid flex-1 place-items-center">
        <WrapFan />
      </div>
      <div className="flex flex-col gap-4 short:gap-2.5">
        <h1 className="font-heading font-black tracking-tight">
          <span className="sr-only">{title}</span>
          <span aria-hidden className="block text-6xl/none short:text-5xl/none">
            {[...title].map((letter, i) => (
              <span
                key={i}
                className="inline-block motion-safe:animate-word"
                style={at(TITLE_AT + i * LETTER_STEP)}
              >
                {letter}
              </span>
            ))}
          </span>
          <span
            className="mt-2 block font-sans text-lg/tight font-semibold text-muted-foreground motion-safe:animate-rise short:mt-1 short:text-base/tight"
            style={at(afterTitle)}
          >
            {brand}
          </span>
        </h1>
        <p
          className="font-heading text-2xl/tight font-bold text-balance motion-safe:animate-rise short:text-xl/tight"
          style={at(afterTitle + 60)}
        >
          {lead}
        </p>
        <ul className="flex flex-col gap-2 text-base/snug text-pretty short:gap-1.5 short:text-sm/snug">
          {lines.map((line, i) => (
            <li
              key={line}
              className="flex gap-3 motion-safe:animate-rise"
              style={at(afterTitle + 120 + i * 60)}
            >
              <ColorDot className={cn('mt-1.5 size-2.5 short:mt-1.25', DOTS[i % DOTS.length])} />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* The entrance is on a wrapper: an animation's fill on the button's own
          `transform` would hold over the `tap` hover and press steps. */}
      <div
        className="flex flex-col pb-[calc(1.5rem+env(safe-area-inset-bottom))] motion-safe:animate-rise short:pb-4"
        style={at(afterTitle + 260)}
      >
        <Button asChild size="lg">
          <Link href="/bienvenue/themes">
            {next}
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
    </>
  )
}
