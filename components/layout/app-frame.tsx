// The app's frame (D-011): a phone-width column (30rem), full width on a
// phone, centred on larger screens over a soft blurred backdrop (issue #47,
// D-015), with a faint ring and a soft shadow outside it so the column reads
// as the app.
//
// From `md` (D-023) there is no column: no ring, no shadow, no blobs. A
// screen with the navigation (home, Mon musée, Mes thèmes, 404) fills the
// window and puts its content in the `page-wide` container (globals.css).
// The wrap player and the first launch keep a centred story width,
// edge-free over a plain ground or the slide's colour, unless the screen
// opts in to the window: put `data-frame="wide"` on its <main> (#129, #130,
// #132), then lay its content out in `page-wide` like the others.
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
// the column's own ground or text. From `md` it is the solid colour alone.
import { cn } from '@/lib/utils'

import { Backdrop } from './backdrop'

export function AppFrame({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <>
      <Backdrop />
      <div
        data-slot="app-frame"
        className={cn(
          'relative mx-auto flex min-h-dvh w-full max-w-120 flex-col overflow-x-clip bg-background sm:shadow-column sm:ring-1 sm:ring-ink/10 md:shadow-none md:ring-0 md:has-data-[frame=wide]:max-w-none md:has-data-[slot=bottom-nav]:max-w-none',
          className,
        )}
        {...props}
      />
    </>
  )
}
