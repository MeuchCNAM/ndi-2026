// What the ending card says (#41, #8), for the slide and for its shareable
// image alike (carte.png/), so the two never drift apart: « Ta carte
// Océans », the wrap's 3 figures, « Ça marche. », and what remains to be
// done in one line (the editorial rule: no naive positivity).
import type { Figure, Slide, ThemeId, Wrap } from '@/content/types'

type Recap = Extract<Slide, { kind: 'recap' }>

/** A wrap that exists, for « Wrap suivant » (#8): its theme and name. */
export type WrittenWrap = { id: ThemeId; name: string }

export type CardContent = {
  /** « Ta carte Océans » */
  label: string
  /** The theme's name, as big as it gets: « Océans » */
  name: string
  /** The recap's title: « Océans, en 3 chiffres » */
  title: string
  figures: readonly Figure[]
  /** « À faire : 35,5 % des stocks… », or null for a wrap without a remains slide. */
  remains: string | null
}

export function cardContent(wrap: Wrap, recap: Recap, name: string): CardContent {
  const remains = wrap.slides.find((s) => s.kind === 'remains')
  const first = remains?.kind === 'remains' ? remains.items[0] : undefined
  return {
    label: `Ta carte ${name}`,
    name,
    title: recap.title,
    figures: recap.figures,
    remains: first ? `À faire : ${first.value} ${first.label}` : null,
  }
}

/** The recap slide of a wrap (the content test guarantees one, last). */
export function recapOf(wrap: Wrap): Recap | undefined {
  const last = wrap.slides.at(-1)
  return last?.kind === 'recap' ? last : undefined
}
