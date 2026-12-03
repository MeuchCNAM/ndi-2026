// What is left to do (the editorial rule): honest figures, each sourced.
// Entrance (#41): the title word by word, then each item in turn: its value
// rolls, its label and source rise. The items start while the title is
// still arriving, so the whole slide stands in about 1.5 s.
import { delay, START } from '../motion/delay'
import { RollingValue } from '../motion/rolling-value'
import { Words } from '../motion/words'
import { SourceLine } from './source-line'
import type { SlideOf } from './types'

/** Between two items. */
const ITEM_STEP = 120

export function RemainsSlide({ slide }: { slide: SlideOf<'remains'> }) {
  return (
    <>
      <h2 className="font-heading text-5xl/tight font-black tracking-tight text-balance short:text-4xl/tight">
        <Words text={slide.title} at={START} />
      </h2>
      <ul className="flex flex-col gap-4 short:gap-2.5">
        {slide.items.map((item, i) => {
          const at = START + 250 + i * ITEM_STEP
          return (
            <li key={item.value} className="flex flex-col gap-1">
              <p
                className="font-heading text-4xl/none font-black tracking-tight motion-safe:animate-rise"
                style={delay(at)}
              >
                <RollingValue value={item.value} at={at} small />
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
