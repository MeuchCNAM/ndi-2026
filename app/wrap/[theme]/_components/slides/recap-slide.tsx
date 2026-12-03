// The last slide (#41, #8): the ending card people keep (« Ta carte
// Océans »), then « Partager ma carte » and « Wrap suivant ».
import type { Wrap } from '@/content/types'

import { cardContent, type WrittenWrap } from '../card-content'
import type { SlideMotion } from '../motion/variants'
import { EndActions } from './end-actions'
import { EndCard } from './end-card'
import type { SlideOf } from './types'

type RecapSlideProps = {
  slide: SlideOf<'recap'>
  wrap: Wrap
  written: readonly WrittenWrap[]
  motion: SlideMotion<'recap'>
}

export function RecapSlide({ slide, wrap, written, motion }: RecapSlideProps) {
  const name = written.find((entry) => entry.id === wrap.theme)?.name ?? wrap.title
  return (
    <>
      <EndCard card={cardContent(wrap, slide, name)} motion={motion} />
      <EndActions theme={wrap.theme} name={name} written={written} />
    </>
  )
}
