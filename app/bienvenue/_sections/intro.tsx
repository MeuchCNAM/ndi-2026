// Step 1 of first launch (#82): the fanned wrap, « Bienvenue » huge, what the
// app is in a lead and two lines, then one button to step 2. It opens like a
// wrap (D-016): the cards land, the title bounces in letter by letter, the
// words rise under it, all at rest by about 1.2 s and still under reduced
// motion. One screen from 360×640 up (`short:` steps down under 700px tall,
// phones only: `max-md:short:`, so it never beats the `md`/`lg` layout).
// Tablet (#129): one column, the fan large on top, the button at the bottom
// with the privacy note under it. Desktop: the words and the button on the
// left six columns, the fan centred in the right six (its tilted back
// cards would spill past the content edge from five), the wordmark above.
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'

import { StepMark } from '../_components/step-mark'
import { intro } from '../_content/intro'
import { IntroText } from './intro-text'
import { at, LETTER_STEP, TITLE_AT } from './intro-timing'
import { WrapFan } from './wrap-fan'

export function Intro() {
  const { title, next, note } = intro
  const afterTitle = TITLE_AT + title.length * LETTER_STEP
  return (
    <>
      <div className="flex items-center justify-end pt-5 md:justify-between md:py-7 max-md:short:pt-3">
        {/* The h1 already says « dans Munch. »: the wordmark is the picture. */}
        <span
          aria-hidden
          className="hidden font-heading text-3xl font-black tracking-tight md:block"
        >
          Munch
        </span>
        <StepMark step={1} />
      </div>
      <div className="flex flex-1 flex-col gap-6 md:gap-8 md:pb-8 lg:grid lg:grid-cols-12 lg:content-center lg:items-center lg:gap-6 lg:pb-12 max-md:short:gap-3 max-md:shorter:gap-2">
        {/* The fan takes the screen's slack, centred in it, so a tall phone
            gets a bigger picture rather than a gap above the button. */}
        <div className="grid flex-1 place-items-center lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:h-130 lg:max-xl:h-110">
          <WrapFan />
        </div>
        {/* `contents` below `lg`: the words and the button stay children of
            the column, so the button keeps to the bottom on a phone. */}
        <div className="contents lg:col-span-6 lg:row-start-1 lg:flex lg:flex-col lg:gap-9">
          <IntroText />
          {/* The entrance is on a wrapper: an animation's fill on the button's
              own `transform` would hold over the `tap` hover and press steps. */}
          <div
            className="flex flex-col pb-[calc(1.5rem+env(safe-area-inset-bottom))] motion-safe:animate-rise md:items-center md:gap-3 md:pb-0 lg:items-start xl:flex-row xl:items-center xl:gap-5 max-md:short:pb-4"
            style={at(afterTitle + 260)}
          >
            <Button asChild size="lg" className="md:h-16 md:self-stretch lg:h-15 lg:self-auto">
              <Link href="/bienvenue/themes">
                {next}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <p className="hidden text-base text-muted-foreground md:block">{note}</p>
          </div>
        </div>
      </div>
    </>
  )
}
