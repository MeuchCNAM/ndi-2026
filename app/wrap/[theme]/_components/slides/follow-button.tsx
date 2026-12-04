'use client'
// « Suivre ce projet » (#7): a toggle stored in localStorage (D-009) through
// the store, so Mon musée (#11) lists the project. The player leaves taps on
// buttons alone, so following never turns the page.
import { Check, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { Project } from '@/content/types'
import { useStore } from '@/hooks/use-store'

export function FollowButton({ project }: { project: Project }) {
  const { state, toggleFollow } = useStore()
  const followed = state.followed.includes(project.id)

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Button
        // Wraps at 200 % text instead of running off the side (#86).
        className="h-auto min-h-12 max-w-full py-2 whitespace-normal"
        variant={followed ? 'outline' : 'ink'}
        aria-pressed={followed}
        onClick={() => toggleFollow(project)}
      >
        {followed ? <Check strokeWidth={3} aria-hidden /> : <Plus strokeWidth={3} aria-hidden />}
        {followed ? 'Suivi' : 'Suivre ce projet'}
      </Button>
      {/* Always there, so screen readers announce the text when it appears. */}
      <output className="text-sm font-semibold">{followed ? 'Ajouté à Mon musée' : null}</output>
    </div>
  )
}
