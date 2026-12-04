// A photograph (#52, D-017): full-bleed at the top, then a solid band in the
// slide's colour with the year, one line, the sources, the official link and
// the credit in small print. The words sit on the band, never on the photo,
// so the ink keeps its ratio on the pastel (D-015) whatever the picture. The
// band is filled (not see-through), so the decorative circle and dot behind
// the slide never run under the words.
// Entrance (#41, #50): the photo arrives as `pickMotion` chose (`rise` with
// the slide; `zoom` settling into its frame from slightly closer; `side`
// revealed left to right), the year pops, then the line, the sources and the
// credit rise in turn.
import Image from 'next/image'

import type { ThemeId } from '@/content/types'
import { cn } from '@/lib/utils'

import { delay, START } from '../motion/delay'
import type { SlideMotion } from '../motion/variants'
import { slideFill } from '../slide-colors'
import { OfficialLink } from '@/components/ui/official-link'
import { SourceLine } from './source-line'
import type { SlideOf } from './types'

/** Where the crop keeps the subject (`Image['focus']`). */
const FOCUS = { left: 'object-left', center: 'object-center', right: 'object-right' } as const

/** The frame's entrance, and the photograph's inside it. */
const PHOTO: Record<SlideMotion<'photo'>['entrance'], { frame: string; image: string }> = {
  rise: { frame: 'motion-safe:animate-rise', image: '' },
  zoom: { frame: '', image: 'motion-safe:animate-settle' },
  side: { frame: 'motion-safe:animate-reveal', image: '' },
}

type PhotoSlideProps = { slide: SlideOf<'photo'>; theme: ThemeId; motion: SlideMotion<'photo'> }

export function PhotoSlide({ slide, theme, motion }: PhotoSlideProps) {
  const photo = PHOTO[motion.entrance]
  const { image } = slide
  return (
    <>
      {/* Bleeds over the slide's side and top padding (slide-view's px-6 pt-2). */}
      <div
        className={cn(
          'relative -mx-6 -mt-2 min-h-32 flex-1 overflow-hidden bg-ink/10',
          photo.frame,
        )}
        style={delay(0)}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          // The player is the phone column: the viewport's width up to 30rem.
          sizes="(max-width: 30rem) 100vw, 30rem"
          className={cn('object-cover', image.focus && FOCUS[image.focus], photo.image)}
        />
      </div>
      {/* Bleeds over slide-view's gap above, sides and padding below (gap-5 px-6 pb-6). */}
      <div
        className={cn(
          'relative -mx-6 -mt-5 -mb-6 flex flex-col gap-3 px-6 pt-4 pb-6 short:-mt-3 short:-mb-4 short:gap-2 short:pt-3 short:pb-4',
          slideFill(slide.color, theme),
        )}
      >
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
          className="-mt-2 inline-flex min-h-11 tap items-center self-start rounded-sm text-sm focus-ring motion-safe:animate-rise short:-mt-1"
          style={delay(START + 500)}
        >
          <span>
            Photo&nbsp;: {image.credit}, <span className="link-line">{image.licence}</span>
            <span className="sr-only"> (nouvel onglet)</span>
          </span>
        </a>
      </div>
    </>
  )
}
