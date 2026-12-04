'use client'
// « Suivre ce projet » (#7): a bookmark toggle (#125) stored in localStorage
// (D-009) through the store, so Mon musée (#11) lists the project. The player
// leaves taps on buttons alone, so following never turns the page.
import { Bookmark } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { Project } from '@/content/types'
import { useStore } from '@/hooks/use-store'
import { cn } from '@/lib/utils'

export function FollowButton({ project }: { project: Project }) {
  const { state, toggleFollow } = useStore()
  const followed = state.followed.includes(project.id)

  return (
    <div className="flex min-w-0 items-center gap-3">
      {/* Always there, so screen readers announce the text when it appears. */}
      <output className="text-right text-sm/tight font-semibold">
        {followed ? 'Ajouté à Mon musée' : null}
      </output>
      <Button
        size="sm"
        variant={followed ? 'ink' : 'secondary'}
        // One name for both states: `aria-pressed` says which.
        aria-label="Suivre ce projet"
        title="Suivre ce projet"
        aria-pressed={followed}
        onClick={() => toggleFollow(project)}
      >
        <Bookmark aria-hidden className={cn(followed && 'fill-current')} />
      </Button>
    </div>
  )
}
