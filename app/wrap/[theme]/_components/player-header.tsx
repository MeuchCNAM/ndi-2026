// The player's top bar: the segmented progress bar, the wrap's title and
// the close button (home). Drawn in the slide's text colour.
import { X } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type PlayerHeaderProps = { title: string; index: number; count: number }

export function PlayerHeader({ title, index, count }: PlayerHeaderProps) {
  return (
    <header className="relative z-20 flex flex-col gap-3 px-4 pt-4">
      {/* Decorative: the live region announces « Page n sur m ». */}
      <div aria-hidden className="flex gap-1.5">
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            data-testid="progress-segment"
            data-done={i <= index}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-current/30"
          >
            <span
              className={cn(
                'block h-full origin-left rounded-full bg-current motion-safe:transition-transform motion-safe:duration-300',
                i <= index ? 'scale-x-100' : 'scale-x-0',
              )}
            />
          </span>
        ))}
      </div>
      {/* From `md` the stage's top bar has the title and the close button (#132). */}
      <div className="flex items-center justify-between gap-3 md:hidden">
        <h1 className="font-heading text-lg/tight font-bold">{title}</h1>
        <Button asChild variant="ink" size="icon-sm">
          <Link href="/" aria-label="Fermer le wrap">
            <X aria-hidden />
          </Link>
        </Button>
      </div>
    </header>
  )
}
