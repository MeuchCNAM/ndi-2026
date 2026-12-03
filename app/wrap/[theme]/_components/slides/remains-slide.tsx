// What is left to do (the editorial rule): honest figures, each sourced.
import { SourceLine } from './source-line'
import type { SlideOf } from './types'

export function RemainsSlide({ slide }: { slide: SlideOf<'remains'> }) {
  return (
    <>
      <h2 className="font-heading text-5xl/tight font-black tracking-tight text-balance">
        {slide.title}
      </h2>
      <ul className="flex flex-col gap-4">
        {slide.items.map((item) => (
          <li key={item.value} className="flex flex-col gap-1 motion-safe:animate-bounce-in">
            <p className="font-heading text-4xl/none font-black tracking-tight">{item.value}</p>
            <p className="text-lg/snug font-semibold">{item.label}</p>
            <SourceLine sources={item.sources} className="text-xs" />
          </li>
        ))}
      </ul>
    </>
  )
}
