'use client'
// The theme chooser (feature 1): the eight themes as toggle chips and one
// pill that saves them and goes home. Used by first launch (/bienvenue/themes) and
// by /themes to change them later. The choice is a draft until the pill is
// pressed, so leaving /themes without saving changes nothing; it starts from
// the stored themes once the store is ready (D-009).
import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'

import { Button } from '@/components/ui/button'
import { themes } from '@/content'
import { useStore } from '@/hooks/use-store'
import { cn } from '@/lib/utils'

import { ThemeToggle } from './theme-toggle'

type ThemeChooserProps = {
  /** Id of the heading that asks the question: it names the group of chips. */
  labelledBy: string
  submitLabel: string
  /**
   * Pin the button to the bottom of the viewport. Only where the bottom nav
   * is hidden (/bienvenue/themes): elsewhere the nav is the sticky bar, and a second
   * one would slide under it.
   */
  pinned?: boolean
  /** Chips pop in one after another (first launch, #82); D-016: at rest under reduced motion. */
  entrance?: boolean
}

/** The first chip pops in after the question; then one every CHIP_STEP ms. */
const CHIPS_AT = 250
const CHIP_STEP = 50

function statusText(count: number): string {
  if (count === 0) return 'Choisis au moins un thème pour continuer.'
  return count === 1 ? '1 thème choisi' : `${count} thèmes choisis`
}

export function ThemeChooser({
  labelledBy,
  submitLabel,
  pinned = false,
  entrance = false,
}: ThemeChooserProps) {
  const { state, setThemes } = useStore()
  const router = useRouter()
  const statusId = useId()
  const [draft, setDraft] = useState<readonly string[] | null>(null)
  const chosen = draft ?? state.themes

  function toggle(id: string) {
    setDraft(chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id])
  }

  function save(event: React.FormEvent) {
    event.preventDefault()
    if (chosen.length === 0) return
    setThemes(chosen)
    router.push('/')
  }

  return (
    <form onSubmit={save} className="@container flex flex-1 flex-col gap-4">
      <fieldset aria-labelledby={labelledBy} className="min-w-0">
        <ul className="grid grid-cols-2 gap-3 pt-2 @2xl:grid-cols-4 [@media(max-height:760px)]:gap-2">
          {themes.map((theme, i) => (
            <li
              key={theme.id}
              className={cn(entrance && 'motion-safe:animate-pop')}
              style={entrance ? { animationDelay: `${CHIPS_AT + i * CHIP_STEP}ms` } : undefined}
            >
              <ThemeToggle theme={theme} pressed={chosen.includes(theme.id)} onToggle={toggle} />
            </li>
          ))}
        </ul>
      </fieldset>
      {/* mt-auto: at the bottom of a short page, in thumb reach; pinned, whatever the scroll. */}
      <div
        className={cn(
          // Wide: the button follows the chips instead of sinking to the screen's foot.
          'mt-auto flex flex-col items-stretch gap-2 bg-background pt-2 pb-6 @2xl:mt-6 @2xl:w-96 @2xl:self-center',
          pinned &&
            'sticky bottom-0 pb-[calc(1.5rem+env(safe-area-inset-bottom))] [@media(max-height:760px)]:pb-[calc(0.75rem+env(safe-area-inset-bottom))]',
        )}
      >
        <p id={statusId} aria-live="polite" className="text-center text-sm text-muted-foreground">
          {statusText(chosen.length)}
        </p>
        <Button type="submit" size="lg" disabled={chosen.length === 0} aria-describedby={statusId}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
