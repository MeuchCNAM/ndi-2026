// The app's frame (D-011): a phone-width column (30rem), full width on a
// phone, centred on the night-blue page on larger screens, where frank
// borders make it read as a deliberate screen rather than a stranded strip.
import { cn } from '@/lib/utils'

export function AppFrame({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="app-frame"
      className={cn(
        'relative mx-auto flex min-h-dvh w-full max-w-120 flex-col overflow-x-clip bg-background sm:border-x-2',
        className,
      )}
      {...props}
    />
  )
}
