'use client'
// The desktop stage's right column (#132): where the story is (« 5 sur 18 »
// and what comes next), the wrap's projects with a bookmark each (the same
// store as the project slides' « Suivre ce projet », #125), and the keys
// that turn the page. « En savoir plus » takes its place while open.
// A project's name jumps to its slide, like the table of contents (#169);
// the one on screen is marked current.
import { ArrowLeft, ArrowRight, Bookmark, type LucideIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { Project, Wrap } from '@/content/types'
import { useStore } from '@/hooks/use-store'
import { plural } from '@/lib/plural'
import { cn } from '@/lib/utils'

import { FUTURE } from './toc'

type StageAsideProps = {
  index: number
  count: number
  /** Where « Et maintenant ? » is. */
  pivot: number
  projects: readonly Project[]
  /** To find each project's slide. */
  slides: Wrap['slides']
  onJump: (index: number) => void
  className?: string
}

function whatsNext(index: number, count: number, pivot: number): string {
  if (index < pivot - 1) {
    const left = pivot - 1 - index
    return `Encore ${left} ${plural(left, 'page', 'pages')} avant «\u00a0${FUTURE}\u00a0»`
  }
  if (index === pivot - 1) return `Juste après\u00a0: «\u00a0${FUTURE}\u00a0»`
  const left = count - 1 - index
  if (left === 0) return 'Ta carte, à partager.'
  return `Encore ${left} ${plural(left, 'page', 'pages')} avant ta carte`
}

const block = 'flex flex-col rounded-card bg-paper px-6 py-5.5'
const label = 'text-sm font-bold text-muted-foreground'

export function StageAside({
  index,
  count,
  pivot,
  projects,
  slides,
  onJump,
  className,
}: StageAsideProps) {
  return (
    <aside aria-label="Où tu en es" className={cn('flex-col gap-4 text-ink', className)}>
      <section className={cn(block, 'gap-2.5')}>
        <h2 className={label}>Où tu en es</h2>
        <p className="font-heading text-5xl/none font-black">
          {index + 1} <span className="text-2xl">sur {count}</span>
        </p>
        <p className="text-sm/snug">{whatsNext(index, count, pivot)}</p>
      </section>
      {projects.length > 0 ? (
        <section className={cn(block, 'gap-3')}>
          <h2 className={label}>À suivre dans ce wrap</h2>
          <ul className="flex flex-col gap-2">
            {projects.map((project) => {
              const at = slides.findIndex(
                (slide) => slide.kind === 'project' && slide.projectId === project.id,
              )
              return (
                <ProjectRow
                  key={project.id}
                  project={project}
                  current={at === index}
                  onOpen={at === -1 ? undefined : () => onJump(at)}
                />
              )
            })}
          </ul>
        </section>
      ) : null}
      <ul aria-label="Raccourcis clavier" className="mt-auto flex flex-col gap-2 px-2 text-sm">
        <Key icon={ArrowRight} name="Flèche droite" action="avancer" />
        <Key icon={ArrowLeft} name="Flèche gauche" action="revenir" />
      </ul>
    </aside>
  )
}

type ProjectRowProps = {
  project: Project
  /** Its slide is the one on screen. */
  current: boolean
  /** Jumps to its slide; none if the wrap has no slide for it. */
  onOpen?: () => void
}

function ProjectRow({ project, current, onOpen }: ProjectRowProps) {
  const { state, toggleFollow } = useStore()
  const followed = state.followed.includes(project.id)
  const id = `aside-project-${project.id}`
  return (
    <li className="flex items-center justify-between gap-3">
      {onOpen ? (
        <button
          type="button"
          id={id}
          aria-current={current ? 'step' : undefined}
          onClick={onOpen}
          className="min-h-11 flex-1 tap text-left text-sm/snug font-semibold focus-ring"
        >
          {/* The one link look; the current one sits on the pop fill, like the nav's. */}
          <span
            className={cn(
              '-mx-1.5 rounded-sm box-decoration-clone px-1.5 py-0.5 link-line',
              current && 'bg-pop text-pop-foreground',
            )}
          >
            {project.name}
          </span>
        </button>
      ) : (
        <span id={id} className="text-sm/snug font-semibold">
          {project.name}
        </span>
      )}
      <Button
        size="icon-sm"
        variant={followed ? 'ink' : 'outline'}
        aria-label="Suivre ce projet"
        aria-describedby={id}
        aria-pressed={followed}
        title="Suivre ce projet"
        onClick={() => toggleFollow(project)}
      >
        <Bookmark aria-hidden className={cn(followed && 'fill-current')} />
      </Button>
    </li>
  )
}

type KeyProps = { icon: LucideIcon; name: string; action: string }

function Key({ icon: Icon, name, action }: KeyProps) {
  return (
    <li className="flex items-center gap-2.5">
      <kbd className="grid h-7 min-w-8 place-items-center rounded-md border-2 border-ink">
        <Icon aria-hidden strokeWidth={2.5} className="size-4" />
        <span className="sr-only">{name}</span>
      </kbd>
      {action}
    </li>
  )
}
