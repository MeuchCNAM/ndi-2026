// The last slide: the wrap in 3 figures, each on an ink block.
// Entrance (#41): the title word by word, then each figure pops in and rolls.
import { afterWords, delay, START } from '../motion/delay'
import { RollingValue } from '../motion/rolling-value'
import { Words } from '../motion/words'
import type { SlideOf } from './types'

export function RecapSlide({ slide }: { slide: SlideOf<'recap'> }) {
  const after = afterWords(slide.title, START) - 80
  return (
    <>
      <h2 className="font-heading text-5xl/tight font-black tracking-tight text-balance">
        <Words text={slide.title} at={START} />
      </h2>
      <ol className="grid grid-cols-[auto_1fr] gap-3">
        {slide.figures.map((figure, i) => (
          <li
            key={figure.value}
            className="col-span-2 grid grid-cols-subgrid items-center gap-4 rounded-card bg-night px-5 py-4 text-cream motion-safe:animate-pop"
            style={delay(after + i * 150)}
          >
            <RollingValue
              value={figure.value}
              at={after + i * 150 + 100}
              small
              className="font-heading text-4xl/none font-black tracking-tight whitespace-nowrap text-lime"
            />
            <span className="text-base/snug font-semibold text-balance">{figure.label}</span>
          </li>
        ))}
      </ol>
      {/* TODO(#8): « Partager » and « Wrap suivant », with `pointer-events-auto`. */}
    </>
  )
}
