// Step 1's words (#82): « Bienvenue » huge, bouncing in letter by letter,
// then « dans Munch. », the lead and two lines rising under it. Sizes step
// up on a tablet and a desktop (#129); the copy is the same everywhere.
import { ColorDot } from '@/components/ui/color-dot'
import { cn } from '@/lib/utils'

import { intro } from '../_content/intro'
import { at, LETTER_STEP, TITLE_AT } from './intro-timing'

const DOTS = ['bg-blue', 'bg-lilac'] as const

export function IntroText() {
  const { title, brand, lead, lines } = intro
  const afterTitle = TITLE_AT + title.length * LETTER_STEP
  return (
    <div className="flex flex-col gap-4 md:gap-6 lg:gap-7 max-md:short:gap-2.5 max-md:shorter:gap-2">
      <h1 className="font-heading font-black tracking-tight">
        <span className="sr-only">{title}</span>
        <span
          aria-hidden
          className="block text-6xl/none md:text-8xl/none max-md:short:text-5xl/none"
        >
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
          className="mt-2 block font-sans text-lg/tight font-semibold text-muted-foreground motion-safe:animate-rise md:text-xl/tight lg:text-2xl/tight max-md:short:mt-1 max-md:short:text-base/tight"
          style={at(afterTitle)}
        >
          {brand}
        </span>
      </h1>
      <p
        className="font-heading text-2xl/tight font-bold text-balance motion-safe:animate-rise md:max-w-140 md:text-3xl/tight lg:text-4xl/tight max-md:short:text-xl/tight"
        style={at(afterTitle + 60)}
      >
        {lead}
      </p>
      <ul className="flex flex-col gap-2 text-base/snug text-pretty md:max-w-136 md:gap-3 md:text-lg/snug max-md:short:gap-1.5 max-md:short:text-sm/snug">
        {lines.map((line, i) => (
          <li
            key={line}
            className="flex gap-3 motion-safe:animate-rise md:gap-3.5"
            style={at(afterTitle + 120 + i * 60)}
          >
            <ColorDot
              className={cn(
                'mt-1.5 size-2.5 md:mt-2 md:size-3 max-md:short:mt-1.25',
                DOTS[i % DOTS.length],
              )}
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
