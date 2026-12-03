// A photograph (#52, D-017): full-bleed at the top, then a solid band in the
// slide's colour with the year, one line, the sources, the official link and
// the credit in small print. The words sit on the band, never on the photo,
// so the ink keeps its ratio on the pastel (D-015) whatever the picture.
// Entrance (#41): the photo rises with the slide, the year pops, then the
// line, the sources and the credit rise in turn.
import Image from 'next/image'

import { cn } from '@/lib/utils'

import { delay, START } from '../motion/delay'
import { OfficialLink } from './official-link'
import { SourceLine } from './source-line'
import type { SlideOf } from './types'

export function PhotoSlide({ slide }: { slide: SlideOf<'photo'> }) {
  const { image } = slide
  return (
    <>
      {/* Bleeds over the slide's side and top padding (slide-view's px-6 pt-2). */}
      <div
        className="relative -mx-6 -mt-2 min-h-32 flex-1 overflow-hidden bg-ink/10 motion-safe:animate-rise"
        style={delay(0)}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          // The player is the phone column: the viewport's width up to 30rem.
          sizes="(max-width: 30rem) 100vw, 30rem"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-2">
        <p
          className="origin-left font-heading text-5xl/none font-black tracking-tight motion-safe:animate-pop short:text-4xl/none"
          style={delay(START)}
        >
          {slide.year}
        </p>
        <p
          className="text-xl/snug font-semibold text-balance motion-safe:animate-rise short:text-lg/snug"
          style={delay(START + 250)}
        >
          {slide.line}
        </p>
      </div>
      <div
        className={cn(
          'flex flex-col motion-safe:animate-rise',
          // Sources and link on one line when they fit.
          'gap-x-4 min-[22rem]:flex-row min-[22rem]:flex-wrap min-[22rem]:items-center',
        )}
        style={delay(START + 400)}
      >
        <SourceLine sources={slide.sources} />
        {slide.link ? <OfficialLink link={slide.link} /> : null}
      </div>
      {/* The credit links to the file's page, where its licence stands (CC BY asks for it). */}
      <a
        href={image.sourceUrl}
        target="_blank"
        rel="noopener"
        className="-mt-3 inline-flex min-h-11 tap items-center self-start rounded-sm text-sm focus-ring motion-safe:animate-rise short:-mt-2"
        style={delay(START + 500)}
      >
        <span>
          Photo&nbsp;: {image.credit}, <span className="link-line">{image.licence}</span>
          <span className="sr-only"> (nouvel onglet)</span>
        </span>
      </a>
    </>
  )
}
