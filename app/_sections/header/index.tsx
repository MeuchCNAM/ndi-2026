// Home's header: the app's name, its promise, and the streak. The name stays
// on one line beside the streak at 360px, so it reads as a name, not a stack.
import { ColorDot } from '@/components/ui/color-dot'

import { Streak } from './streak'

export function Header() {
  return (
    <header className="relative isolate flex items-start justify-between gap-4 px-6 pt-10">
      <ColorDot className="absolute top-4 right-1/3 -z-10 size-4 bg-lavender" />
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-4xl/none font-black tracking-tight motion-safe:animate-bounce-in">
          Ça marche.
        </h1>
        <p className="text-base text-muted-foreground">Le musée vivant des réussites</p>
      </div>
      <Streak />
    </header>
  )
}
