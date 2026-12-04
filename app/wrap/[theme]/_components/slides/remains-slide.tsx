// What is left to do (the editorial rule): honest figures, each sourced.
// Entrance (#41, #50): the title word by word, then each item in turn, as
// `pickMotion` chose: `cascade` its value rises and rolls; `sides` the item
// slides in from alternate sides, its value rolling; `stamp` its value lands
// from nearly twice its size. Its label and source rise after. The items
// start while the title is still arriving: the slide stands in about 1.5 s.
import { cn } from '@/lib/utils'

import { delay, START } from '../motion/delay'
import { fly, side } from '../motion/fly'
import { RollingValue } from '../motion/rolling-value'
import type { SlideMotion } from '../motion/variants'
import { Words } from '../motion/words'
import { SourceLine } from './source-line'
import type { SlideOf } from './types'

/** Between two items. */
const ITEM_STEP = 120

type RemainsSlideProps = {
  slide: SlideOf<'remains'>
  motion: SlideMotion<'remains'>
}

export function RemainsSlide({ slide, motion }: RemainsSlideProps) {
  const { entrance } = motion
  return (
    <>
      <h2 className="font-heading text-5xl/tight font-black tracking-tight text-balance short:text-3xl/tight">
        <Words text={slide.title} at={START} title={motion.title} />
      </h2>
      <ul className="flex flex-col gap-4 short:gap-1.5">
        {slide.items.map((item, i) => {
          const at = START + 250 + i * ITEM_STEP
          return (
            <li
              key={item.value}
              className={cn(
                'flex flex-col gap-1 short:gap-0.5',
                entrance === 'sides' && 'motion-safe:animate-fly',
              )}
              style={fly({ x: `${side(i) * 3}rem` }, at)}
            >
              <p
                className={cn(
                  'origin-left font-heading text-4xl/none font-black tracking-tight',
                  entrance === 'cascade' && 'motion-safe:animate-rise',
                  entrance === 'stamp' && 'motion-safe:animate-slam',
                )}
                style={delay(at)}
              >
                {entrance === 'stamp' ? (
                  item.value
                ) : (
                  <RollingValue value={item.value} at={at} small />
                )}
              </p>
              <p
                className="text-lg/snug font-semibold motion-safe:animate-rise short:text-base/snug"
                style={delay(at + 120)}
              >
                {item.label}
              </p>
              <SourceLine
                sources={item.sources}
                className="motion-safe:animate-rise"
                style={delay(at + 200)}
              />
            </li>
          )
        })}
      </ul>
    </>
  )
}
