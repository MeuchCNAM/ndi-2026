// Showcase of a wrap slide: a flat colour block, a huge figure in Fraunces,
// pill buttons drawn in the block's text colour, the bounce entrance.
// Dates only: a real figure would need its source (editorial rule, D-010).
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { ColorDot } from '@/components/ui/color-dot'

export function SampleSlide() {
  return (
    <section aria-labelledby="slide-title" className="px-4 py-6">
      <div className="relative isolate flex flex-col gap-6 overflow-hidden rounded-4xl bg-coral p-6 text-coral-foreground on-color motion-safe:animate-bounce-in">
        <ColorDot className="absolute -top-12 -right-12 -z-10 size-36 bg-lavender" />
        <Chip className="self-start">
          <ColorDot />
          Exemple de slide
        </Chip>
        <p className="font-heading text-6xl/none font-black tracking-tight">
          <span className="block">2006</span>
          <span className="block">→&nbsp;2046</span>
        </p>
        <h2 id="slide-title" className="font-heading text-3xl/tight font-bold text-balance">
          Ce qu’on a réussi, ce qui se prépare.
        </h2>
        <div className="flex flex-col gap-3">
          <Button variant="ink">
            Et maintenant&nbsp;?
            <ArrowRight aria-hidden />
          </Button>
          <Button variant="outline">En savoir plus</Button>
        </div>
      </div>
    </section>
  )
}
