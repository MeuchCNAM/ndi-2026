// The wrap's table of contents (#132): its two halves, one row per slide,
// each a year (when the slide has one) and a short label. Everything comes
// from the slides themselves, never written by hand: a new slide in
// content/ is a new row.
import type { Slide, Wrap } from '@/content/types'

type TocEntry = { index: number; year: number | null; label: string }

export type TocHalf = {
  /** « Ce qu’on a réussi », « Et maintenant ? » */
  title: string
  /** « 2006 → 2026 » */
  span: string
  entries: TocEntry[]
}

export const PAST = 'Ce qu’on a réussi'
export const FUTURE = 'Et maintenant ?'

/** The first sentence, without its final full stop: a row shows one line. */
function firstSentence(text: string): string {
  return text.split(/(?<=[.!?])\s/)[0].replace(/\.$/, '')
}

function yearOf(slide: Slide): number | null {
  if ('year' in slide && slide.year) return slide.year
  return slide.kind === 'compare' ? slide.now.year : null
}

function labelOf(slide: Slide, wrap: Wrap): string {
  switch (slide.kind) {
    case 'figure':
      // « 1,55 M de km² protégés… » reads on; « 93 % Les baleines… » doesn't.
      return firstSentence(
        /^\p{Ll}/u.test(slide.label) ? `${slide.value} ${slide.label}` : slide.label,
      )
    case 'photo':
      return firstSentence(slide.line)
    case 'year':
      return slide.line ? firstSentence(slide.line) : String(slide.year)
    case 'project': {
      const project = wrap.projects.find((p) => p.id === slide.projectId)
      return project ? `Projet : ${project.name}` : 'Projet'
    }
    case 'text':
    case 'compare':
    case 'switch':
    case 'remains':
    case 'recap':
      return slide.title
  }
}

/** Where « Et maintenant ? » sits: the second half starts there. */
export function switchIndex(wrap: Wrap): number {
  const at = wrap.slides.findIndex((slide) => slide.kind === 'switch')
  return at === -1 ? wrap.slides.length : at
}

/** « Océans : 2006 → 2046 » → 2006, 2026 (the middle, today) and 2046. */
function spans(title: string): [string, string] {
  const [start, end] = (title.match(/\d{4}/g) ?? []).map(Number)
  if (!start || !end) return ['', '']
  const middle = Math.round((start + end) / 2)
  return [`${start} → ${middle}`, `${middle} → ${end}`]
}

export function tocOf(wrap: Wrap): [TocHalf, TocHalf] {
  const entries = wrap.slides.map((slide, index) => ({
    index,
    year: yearOf(slide),
    label: labelOf(slide, wrap),
  }))
  const pivot = switchIndex(wrap)
  const [past, future] = spans(wrap.title)
  return [
    { title: PAST, span: past, entries: entries.slice(0, pivot) },
    { title: FUTURE, span: future, entries: entries.slice(pivot) },
  ]
}
