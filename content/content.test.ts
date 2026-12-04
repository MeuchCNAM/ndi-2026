/*
 * The editorial rule as a test (D-010): no figure without a source, every
 * wrap says what remains to be done, the recap has 3 figures, ids are unique,
 * milestones are dated. And a wrap tells time (#52): the first half in year
 * order, the projects by their next milestone, no kind twice in a row, every
 * photograph credited and in public/ (D-017), every link https. Runs over
 * every written wrap, so a new theme is checked as soon as its folder exports one.
 */
import { existsSync, statSync } from 'node:fs'
import path from 'node:path'

import { catalogue } from '.'
import type { Figure, Image, Project, Slide, Source, Wrap } from './types'

const wraps = catalogue.flatMap(({ wrap }) => (wrap ? [wrap] : []))

/** Every figure of a wrap: figure slides, comparisons, « what remains » items, the recap. */
function figuresOf(wrap: Wrap): Figure[] {
  return wrap.slides.flatMap((slide) => {
    if (slide.kind === 'figure') return [slide]
    if (slide.kind === 'compare') return [slide.past, slide.now]
    if (slide.kind === 'remains') return slide.items
    if (slide.kind === 'recap') return slide.figures
    return []
  })
}

/** Every source a wrap cites, from its slides and its projects. */
function sourcesOf(wrap: Wrap): Source[] {
  const fromSlides = wrap.slides.flatMap((slide) => {
    if (slide.kind === 'text') return slide.sources ?? []
    if (slide.kind === 'photo') return slide.sources
    return []
  })
  const fromProjects = wrap.projects.flatMap((project) => [
    ...project.sources,
    ...project.milestones.flatMap((milestone) => milestone.sources),
  ])
  return [...figuresOf(wrap).flatMap((figure) => figure.sources), ...fromSlides, ...fromProjects]
}

/** Keys that hold ids, keys, dates, URLs or names as their owners write them. */
const NOT_COPY = [
  'id',
  'projectId',
  'kind',
  'color',
  'theme',
  'date',
  'sources',
  'src',
  'url',
  'sourceUrl',
  'credit',
  'licence',
]

/** The French copy shown to people: every string but ids, keys, dates, URLs and sources. */
function copyOf(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(copyOf)
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) =>
      NOT_COPY.includes(key) ? [] : copyOf(item),
    )
  }
  return []
}

/** A percentage or a number in thousands (`27 000`); a year alone is fine. */
const STATES_A_FIGURE = /%|\d\s\d{3}\b/

const indexOf = (slides: Slide[], kind: Slide['kind']) =>
  slides.findIndex((slide) => slide.kind === kind)

/** The year a slide tells about: its own, or a comparison's « now ». */
function yearOf(slide: Slide): number | undefined {
  if (slide.kind === 'compare') return slide.year ?? slide.now.year
  return 'year' in slide ? slide.year : undefined
}

/** A project's next milestone from today (`YYYY-MM-DD`); one with none left sorts last. */
function nextMilestone(wrap: Wrap, projectId: string): string {
  const today = new Date().toISOString().slice(0, 10)
  const project = wrap.projects.find((p) => p.id === projectId)
  return project?.milestones.find((m) => m.date >= today)?.date ?? '9999-12-31'
}

/** Every photograph of a wrap: photo slides and project headers. */
function imagesOf(wrap: Wrap): Image[] {
  return [
    ...wrap.slides.flatMap((slide) => (slide.kind === 'photo' ? [slide.image] : [])),
    ...wrap.projects.flatMap((project) => (project.image ? [project.image] : [])),
  ]
}

describe.each(wraps.map((wrap) => [wrap.theme, wrap] as const))('the %s wrap', (_, wrap) => {
  it('has 14 to 18 slides', () => {
    expect(wrap.slides.length).toBeGreaterThanOrEqual(14)
    expect(wrap.slides.length).toBeLessThanOrEqual(18)
  })

  it('never shows the same kind twice in a row', () => {
    const kinds = wrap.slides.map((slide) => slide.kind)
    const repeats = kinds.filter((kind, at) => at > 0 && kind === kinds[at - 1])
    expect(repeats, kinds.join(', ')).toEqual([])
  })

  it('tells the first half in year order, every slide dated, none after this year', () => {
    const years = wrap.slides.slice(0, indexOf(wrap.slides, 'switch')).map(yearOf)
    for (const year of years) {
      expect(Number.isInteger(year), years.join(', ')).toBe(true)
      expect(year).toBeGreaterThanOrEqual(2006)
      expect(year).toBeLessThanOrEqual(new Date().getFullYear())
    }
    expect(years).toEqual(years.toSorted())
  })

  it('shows its projects in the order of their next milestone', () => {
    const next = wrap.slides.flatMap((slide) =>
      slide.kind === 'project' ? [nextMilestone(wrap, slide.projectId)] : [],
    )
    expect(next).toEqual(next.toSorted())
  })

  it('credits every photograph: alt, author, licence, its page, a light file in public/', () => {
    for (const image of imagesOf(wrap)) {
      expect(image.src.startsWith(`/img/${wrap.theme}/`), image.src).toBe(true)
      expect(image.src, 'WebP or AVIF').toMatch(/\.(webp|avif)$/)
      for (const text of [image.alt, image.credit, image.licence]) expect(text.trim()).not.toBe('')
      expect(new URL(image.sourceUrl).protocol, image.sourceUrl).toBe('https:')
      const file = path.join(import.meta.dirname, '../public', image.src)
      expect(existsSync(file), `${image.src} is not in public/`).toBe(true)
      expect(statSync(file).size, `${image.src} is over 200 KB`).toBeLessThanOrEqual(200 * 1024)
    }
  })

  it('links only to https pages, each with a label', () => {
    const links = [...wrap.slides, ...wrap.projects].flatMap((item) =>
      'link' in item && item.link ? [item.link] : [],
    )
    for (const link of links) {
      expect(link.label.trim()).not.toBe('')
      expect(new URL(link.url).protocol, link.url).toBe('https:')
    }
  })

  it('cites sources for every photograph’s line', () => {
    for (const slide of wrap.slides) {
      if (slide.kind === 'photo') expect(slide.sources, slide.line).not.toHaveLength(0)
    }
  })

  it('cites at least one source for every figure', () => {
    for (const figure of figuresOf(wrap)) {
      expect(figure.sources, `« ${figure.value} » has no source`).not.toHaveLength(0)
    }
  })

  it('cites sources for a text slide that states a figure', () => {
    for (const slide of wrap.slides) {
      if (slide.kind === 'text' && STATES_A_FIGURE.test(`${slide.title} ${slide.body ?? ''}`)) {
        expect(slide.sources ?? [], slide.title).not.toHaveLength(0)
      }
      // A year marker has nowhere to cite a source: no figure in its line.
      if (slide.kind === 'year') expect(slide.line ?? '').not.toMatch(STATES_A_FIGURE)
    }
  })

  it('gives every source a title, a publisher, a year and an https link', () => {
    for (const source of sourcesOf(wrap)) {
      expect(source.title.trim()).not.toBe('')
      expect(source.publisher.trim()).not.toBe('')
      expect(Number.isInteger(source.year)).toBe(true)
      expect(source.year).toBeLessThanOrEqual(new Date().getFullYear())
      expect(new URL(source.url).protocol, source.url).toBe('https:')
    }
  })

  it('switches to the future once, then says what remains, then ends on the recap', () => {
    const kinds = wrap.slides.map((slide) => slide.kind)
    expect(kinds.filter((kind) => kind === 'switch')).toHaveLength(1)
    expect(indexOf(wrap.slides, 'remains')).toBeGreaterThan(indexOf(wrap.slides, 'switch'))
    expect(kinds.at(-1)).toBe('recap')
  })

  it('has a recap of exactly 3 figures', () => {
    const recap = wrap.slides.at(-1)
    expect(recap?.kind === 'recap' && recap.figures).toHaveLength(3)
  })

  it('shows each of its projects once, after the switch', () => {
    const switchAt = indexOf(wrap.slides, 'switch')
    const shown = wrap.slides.flatMap((slide, at) => {
      if (slide.kind !== 'project') return []
      expect(at).toBeGreaterThan(switchAt)
      return [slide.projectId]
    })
    expect(shown.toSorted()).toEqual(wrap.projects.map((project) => project.id).toSorted())
  })

  it('has at least 2 projects of its own theme', () => {
    expect(wrap.projects.length).toBeGreaterThanOrEqual(2)
    for (const project of wrap.projects) expect(project.theme).toBe(wrap.theme)
  })

  it('writes French typography: ’ and non-breaking spaces', () => {
    for (const text of copyOf({
      title: wrap.title,
      slides: wrap.slides,
      projects: wrap.projects,
    })) {
      expect(text, 'use ’, not a straight apostrophe').not.toMatch(/'/)
      expect(text, 'non-breaking space before : ; ! ? % »').not.toMatch(/ [:;!?%»]/)
      expect(text, 'non-breaking space after «').not.toMatch(/« /)
      expect(text, 'non-breaking space between thousands').not.toMatch(/\d \d{3}\b/)
      expect(text, 'write « 1ᵉʳ » with a superscript').not.toMatch(/\b1er\b/)
    }
  })
})

const projects: Project[] = wraps.flatMap((wrap) => wrap.projects)

describe.each(projects.map((project) => [project.id, project] as const))(
  'the project %s',
  (_, project) => {
    it('cites at least one source', () => {
      expect(project.sources).not.toHaveLength(0)
    })

    it('has at least 2 milestones, each dated, sourced and in date order', () => {
      expect(project.milestones.length).toBeGreaterThanOrEqual(2)
      for (const milestone of project.milestones) {
        expect(milestone.date, milestone.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        // A real calendar day: `2026-02-30` would roll over to March.
        expect(new Date(`${milestone.date}T00:00:00Z`).toISOString()).toContain(milestone.date)
        expect(milestone.sources, milestone.id).not.toHaveLength(0)
      }
      const dates = project.milestones.map((milestone) => milestone.date)
      expect(dates).toEqual(dates.toSorted())
    })
  },
)

describe('ids', () => {
  it('are unique across all wraps, for projects and milestones', () => {
    const ids = projects.flatMap((project) => [
      project.id,
      ...project.milestones.map((milestone) => milestone.id),
    ])
    expect(ids.filter((id, at) => ids.indexOf(id) !== at)).toEqual([])
  })
})
