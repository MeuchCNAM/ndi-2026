// The last slide: the wrap in 3 figures, each on a night-blue block.
import type { SlideOf } from './types'

export function RecapSlide({ slide }: { slide: SlideOf<'recap'> }) {
  return (
    <>
      <h2 className="font-heading text-5xl/tight font-black tracking-tight text-balance">
        {slide.title}
      </h2>
      <ol className="grid grid-cols-[auto_1fr] gap-3">
        {slide.figures.map((figure) => (
          <li
            key={figure.value}
            className="col-span-2 grid grid-cols-subgrid items-center gap-4 rounded-card bg-night px-5 py-4 text-cream motion-safe:animate-bounce-in"
          >
            <span className="font-heading text-4xl/none font-black tracking-tight whitespace-nowrap text-lime">
              {figure.value}
            </span>
            <span className="text-base/snug font-semibold text-balance">{figure.label}</span>
          </li>
        ))}
      </ol>
      {/* TODO(#8): « Partager » and « Wrap suivant », with `pointer-events-auto`. */}
    </>
  )
}
