// The ending card (#41, #8): « Ta carte Océans », a ticket in ink with the
// wrap's 3 figures, what remains in one line, and the « Ça marche. » sticker.
// The same content as the shareable image (card-content.ts, carte.png/).
// Entrance, the wrap's biggest: the card slaps down, its title arrives word
// by word, the figures arrive and roll one after the other, the sticker stamps
// with three dots around it, then what remains. About 2 s, then still.
// Variants (#50), as `pickMotion` chose: the title in the slide's title
// style; the figures `pop` from small, are `deal`t in from alternate sides,
// turned, or `drop` a little from above and bounce.
import { ColorDot } from '@/components/ui/color-dot'
import { cn } from '@/lib/utils'

import type { CardContent } from '../card-content'
import { delay, START } from '../motion/delay'
import { fly, side } from '../motion/fly'
import { RollingValue } from '../motion/rolling-value'
import type { SlideMotion } from '../motion/variants'
import { Words } from '../motion/words'

type Entrance = SlideMotion<'recap'>['entrance']

const FIGURE: Record<Entrance, string> = {
  pop: 'motion-safe:animate-pop',
  deal: 'motion-safe:animate-fly',
  drop: 'motion-safe:animate-fly',
}

/** Where `fly` starts figure `i` from. */
const FROM: Record<Entrance, (i: number) => Parameters<typeof fly>[0]> = {
  pop: () => ({}),
  deal: (i) => ({ x: `${side(i) * 40}%`, r: `${side(i) * 6}deg` }),
  drop: () => ({ y: '-0.75rem' }),
}

/** When each part arrives, in ms after the slide. */
const AT = { title: START + 300, figures: START + 650, stamp: START + 1350 }
const FIGURE_STEP = 250

/** Three dots thrown around the card's top edge as the sticker lands. */
const CONFETTI = [
  '-top-3 right-10 size-5 bg-pop',
  '-top-2 left-16 size-3 bg-ink',
  'top-24 -right-2 size-4 bg-pink',
]

type EndCardProps = { card: CardContent; motion: SlideMotion<'recap'> }

export function EndCard({ card, motion }: EndCardProps) {
  return (
    <div className="@container relative mb-6 short:mb-5">
      <article
        className="flex -rotate-2 flex-col gap-3 rounded-card bg-ink px-5 pt-5 pb-11 text-on-ink motion-safe:animate-slap short:gap-2 short:pt-4 short:pb-9"
        style={delay(START)}
      >
        <h2 className="font-heading text-4xl/tight font-black tracking-tight text-balance short:text-2xl/tight">
          <Words text={card.label} at={AT.title} title={motion.title} />
        </h2>
        {/* One column when the card is narrow for its text (200 %, #21). */}
        <ol className="grid grid-cols-[auto_1fr] gap-x-4 @max-3xs:grid-cols-1">
          {card.figures.map((figure, i) => {
            const at = AT.figures + i * FIGURE_STEP
            return (
              <li
                key={figure.value}
                className={cn(
                  'col-span-full grid grid-cols-subgrid items-center border-t-2 border-dashed border-on-ink/40 py-2.5 short:py-1.5',
                  FIGURE[motion.entrance],
                )}
                style={fly(FROM[motion.entrance](i), at)}
              >
                <RollingValue
                  value={figure.value}
                  at={at}
                  small
                  className="font-heading text-4xl/none font-black tracking-tight whitespace-nowrap text-pop @max-3xs:text-[min(2.25rem,11.5vw)]/none short:text-3xl/none"
                />
                <span className="min-w-0 text-base/snug font-semibold text-balance wrap-break-word short:text-sm/snug">
                  {figure.label}
                </span>
              </li>
            )
          })}
        </ol>
        {card.remains ? (
          <p
            className="border-t-2 border-dashed border-on-ink/40 pt-3 text-sm/snug font-medium motion-safe:animate-rise"
            style={delay(AT.stamp + 200)}
          >
            {card.remains}
          </p>
        ) : null}
      </article>
      <p
        className="absolute right-3 -bottom-4 -rotate-6 rounded-full border-2 border-ink bg-pop px-5 py-1.5 font-heading text-3xl font-black text-pop-foreground motion-safe:animate-stamp short:py-1 short:text-2xl"
        style={delay(AT.stamp)}
      >
        Ça marche.
      </p>
      {CONFETTI.map((spot) => (
        <ColorDot
          key={spot}
          className={cn('absolute motion-safe:animate-pop', spot)}
          style={delay(AT.stamp + 150)}
        />
      ))}
    </div>
  )
}
