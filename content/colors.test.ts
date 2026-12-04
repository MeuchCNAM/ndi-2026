/*
 * Wrapped's rhythm is a new flat colour on every slide (D-011): two slides in
 * a row must not read as one (#48). Since the Aube pastels (D-015), some keys
 * differ in name only to the eye; the pairs below are the ones that do.
 */
import { catalogue } from '.'
import type { Slide, ThemeId, Wrap } from './types'

const wraps = catalogue.flatMap(({ wrap }) => (wrap ? [wrap] : []))

/** `coral` and `lime` are both pinks. */
const LOOK_ALIKE: [Slide['color'], Slide['color']][] = [['coral', 'lime']]

/** A theme's own colour next to its near-twin in the palette. */
const THEME_TWIN: Partial<Record<ThemeId, Slide['color']>> = { oceans: 'blue', sante: 'lime' }

function readsAsOne(a: Slide['color'], b: Slide['color'], theme: ThemeId): boolean {
  const twin = THEME_TWIN[theme]
  const pairs: [Slide['color'], Slide['color']][] = twin
    ? [...LOOK_ALIKE, ['theme', twin]]
    : LOOK_ALIKE
  return a === b || pairs.some((pair) => pair.includes(a) && pair.includes(b))
}

const clashes = ({ slides, theme }: Wrap) =>
  slides.flatMap((slide, at) =>
    at > 0 && readsAsOne(slides[at - 1].color, slide.color, theme)
      ? [`slides ${at} and ${at + 1}: ${slides[at - 1].color}, ${slide.color}`]
      : [],
  )

describe.each(wraps.map((wrap) => [wrap.theme, wrap] as const))('the %s wrap', (_, wrap) => {
  it('changes colour visibly on every slide', () => {
    expect(clashes(wrap)).toEqual([])
  })
})
