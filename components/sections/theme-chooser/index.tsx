'use client'
// The theme chooser (feature 1): the eight themes as toggle chips and one
// pill that saves them and goes home. Used by first launch (/bienvenue/themes) and
// by /themes to change them later. The choice is a draft until the pill is
// pressed, so leaving /themes without saving changes nothing; it starts from
// the stored themes once the store is ready (D-009).
//
// Wide (#130): from the tablet width the chips become colour tiles
// (ThemeTile), and from the desktop width the page's intro, the count and
// the button take a left column beside a 4 × 2 grid of tiles. That is why the
// intro is passed in: it has to sit in the chooser's grid. The widths ask the
// form's container (@2xl from `md`; @5xl from about 1090px, where the four tiles of a row have room).
import { ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'

import { Button } from '@/components/ui/button'
import { themes } from '@/content'
import { useStore } from '@/hooks/use-store'
import { cn } from '@/lib/utils'

import { ThemeTile } from './theme-tile'
import { ThemeToggle } from './theme-toggle'

type ThemeChooserProps = {
  /** The page's title (and its intro line): above the chips, in the left column on a desktop. */
  intro: React.ReactNode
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
  intro,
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
    <form onSubmit={save} className="@container flex flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-4 @5xl:grid @5xl:grid-cols-12 @5xl:grid-rows-[1fr_auto_auto_1fr] @5xl:gap-x-6 @5xl:gap-y-0">
        <div className="@5xl:col-span-4 @5xl:row-start-2 @5xl:pr-4">{intro}</div>
        <fieldset
          aria-labelledby={labelledBy}
          className="min-w-0 @5xl:col-span-8 @5xl:col-start-5 @5xl:row-span-4 @5xl:row-start-1 @5xl:self-center"
        >
          <ul className="grid grid-cols-2 gap-3 pt-2 @2xl:gap-4 @2xl:pt-4 @5xl:grid-cols-4 @5xl:pt-0 [@media(max-height:760px)]:gap-2">
            {themes.map((theme, i) => (
              <li
                key={theme.id}
                className={cn(entrance && 'motion-safe:animate-pop')}
                style={entrance ? { animationDelay: `${CHIPS_AT + i * CHIP_STEP}ms` } : undefined}
              >
                <ThemeToggle
                  theme={theme}
                  pressed={chosen.includes(theme.id)}
                  onToggle={toggle}
                  className="@2xl:hidden"
                />
                <ThemeTile
                  theme={theme}
                  pressed={chosen.includes(theme.id)}
                  onToggle={toggle}
                  className="hidden @2xl:flex"
                />
              </li>
            ))}
          </ul>
        </fieldset>
        {/* mt-auto: at the bottom of a short page, in thumb reach; pinned, whatever the scroll. */}
        <div
          className={cn(
            'mt-auto flex flex-col items-stretch gap-2 bg-background pt-2 pb-6 @2xl:gap-3 @2xl:pt-6',
            pinned &&
              'sticky bottom-0 pb-[calc(1.5rem+env(safe-area-inset-bottom))] [@media(max-height:760px)]:pb-[calc(0.75rem+env(safe-area-inset-bottom))]',
            // Desktop: under the intro, in the left column, never pinned.
            '@5xl:static @5xl:col-span-4 @5xl:row-start-3 @5xl:mt-9 @5xl:py-0 @5xl:pr-4',
          )}
        >
          <p
            id={statusId}
            aria-live="polite"
            className="text-center text-sm text-muted-foreground @2xl:text-base @2xl:font-bold @2xl:text-foreground @5xl:text-left"
          >
            {statusText(chosen.length)}
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={chosen.length === 0}
            aria-describedby={statusId}
            className="@2xl:h-16 @5xl:h-15"
          >
            {submitLabel}
            <ArrowRight aria-hidden className="hidden @2xl:block" />
          </Button>
        </div>
      </div>
    </form>
  )
}
