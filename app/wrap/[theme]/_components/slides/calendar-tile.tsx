// The next step as a tear-off calendar page (#40, direction D): a band with
// the month and year, the day huge in Fraunces, an ink border, two binder
// rings on top. A deadline-only date shows « fin » and the year.
// It sits on the timeline's rail, in the highlight colour; on a slide that
// is itself the highlight colour it turns to paper, or it would vanish.
import { calendarPage } from '@/lib/timeline'
import { cn } from '@/lib/utils'

type CalendarTileProps = { date: string; onHighlight: boolean }

export function CalendarTile({ date, onHighlight }: CalendarTileProps) {
  const { band, big } = calendarPage(date)
  return (
    <div aria-hidden className="relative w-24 shrink-0 motion-safe:animate-bounce-in">
      <div
        className={cn(
          'flex flex-col overflow-hidden rounded-card border-3 border-night text-night',
          onHighlight ? 'bg-cream' : 'bg-lime',
        )}
      >
        <span className="bg-night px-1 pt-2.5 pb-1 text-center text-sm font-bold whitespace-nowrap text-cream">
          {band}
        </span>
        <span
          className={cn(
            'py-2 text-center font-heading leading-none font-black tracking-tight',
            big.length > 2 ? 'text-3xl' : 'text-5xl',
          )}
        >
          {big}
        </span>
      </div>
      <span className="absolute -top-2 left-5 h-4 w-2.5 rounded-full border-2 border-night bg-cream" />
      <span className="absolute -top-2 right-5 h-4 w-2.5 rounded-full border-2 border-night bg-cream" />
    </div>
  )
}
