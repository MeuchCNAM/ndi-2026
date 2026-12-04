// The app's frame (D-011): a phone-width column (30rem), full width on a
// phone, centred on larger screens over a soft blurred backdrop (issue #47,
// D-015), with a faint ring and a soft shadow outside it so the column reads
// as the app.
//
// From `lg`, a screen with the navigation (home, Mon musée, Mes thèmes, 404)
// widens to 64rem (#106); the wrap player and first launch stay the column.
//
// Tinting the backdrop (for the wrap player, or any full-screen page): set
// one colour in the `--backdrop` custom property on <html>; the sides fill
// with it, over the blobs, and crossfade (700ms) whenever it changes. Remove
// it to return to the pastel blobs. Any CSS colour works, a token is best:
//
//   useEffect(() => {
//     const root = document.documentElement
//     root.style.setProperty('--backdrop', 'var(--theme-oceans)')
//     return () => root.style.removeProperty('--backdrop')
//   }, [])
//
// Phones never see it (the column fills the screen), and it never touches
// the column's own ground or text.
import { cn } from '@/lib/utils'

import { Backdrop } from './backdrop'

export function AppFrame({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <>
      <Backdrop />
      <div
        data-slot="app-frame"
        className={cn(
          'relative mx-auto flex min-h-dvh w-full max-w-120 flex-col overflow-x-clip bg-background sm:shadow-column sm:ring-1 sm:ring-ink/10 lg:has-data-[slot=top-nav]:max-w-5xl',
          className,
        )}
        {...props}
      />
    </>
  )
}
