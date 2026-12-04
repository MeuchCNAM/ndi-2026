// What the « En savoir plus » panel (#6) holds for one slide: the context
// (`detail`, or a project's summary), every source behind what the slide
// says, the official link and the credit of the photograph it shows. Null
// when there is nothing to add: the slide then shows no pill.
import type { Image, Link, Project, Slide, Source } from '@/content/types'

export type More = {
  detail?: string
  sources: Source[]
  link?: Link
  image?: Image
}

/** Each source once (by URL), in the order the slide cites them. */
function unique(sources: readonly Source[]): Source[] {
  const seen = new Set<string>()
  return sources.filter((source) => !seen.has(source.url) && seen.add(source.url))
}

function gather(slide: Slide, projects: readonly Project[]): More | null {
  switch (slide.kind) {
    case 'figure':
      return { detail: slide.detail, sources: slide.sources, link: slide.link }
    case 'text':
      return { sources: slide.sources ?? [], link: slide.link }
    case 'photo':
      return { sources: slide.sources, link: slide.link, image: slide.image }
    case 'compare':
      return { sources: [...slide.past.sources, ...slide.now.sources] }
    case 'project': {
      const project = projects.find((p) => p.id === slide.projectId)
      if (!project) return null
      // Its photograph isn't on the slide, so its credit isn't either.
      const steps = project.milestones.flatMap((milestone) => milestone.sources)
      return {
        detail: project.summary,
        sources: [...project.sources, ...steps],
        link: project.link,
      }
    }
    case 'remains':
      return { sources: slide.items.flatMap((item) => item.sources) }
    // A year marker and the pivot state nothing; the recap's figures were
    // each sourced on their own slide, and its card has no room left.
    case 'year':
    case 'switch':
    case 'recap':
      return null
  }
}

export function moreOf(slide: Slide, projects: readonly Project[]): More | null {
  const more = gather(slide, projects)
  if (!more) return null
  const sources = unique(more.sources)
  if (!more.detail && sources.length === 0 && !more.link && !more.image) return null
  return { ...more, sources }
}
