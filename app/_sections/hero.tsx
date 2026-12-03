// Showcase hero: the title type (Fraunces, soft and heavy), a chip and the
// round decorative shapes of cute-alism, until the real home replaces it.
import { Chip } from '@/components/ui/chip'
import { ColorDot } from '@/components/ui/color-dot'

export function Hero() {
  return (
    <section className="relative isolate flex flex-col gap-5 px-6 pt-12 pb-8">
      <ColorDot className="absolute top-6 right-6 -z-10 size-14 bg-coral" />
      <ColorDot className="absolute top-16 right-24 -z-10 size-5 bg-lavender" />
      <Chip className="self-start">
        <ColorDot className="bg-lime" />
        Nuit de l’Info 2026
      </Chip>
      <h1 className="font-heading text-6xl/none font-black tracking-tight text-balance motion-safe:animate-bounce-in">
        Ça marche.
      </h1>
      <p className="text-lg/snug text-pretty">
        Contre l’éco-anxiété, pas des bonnes nouvelles&nbsp;: des preuves que ça marche.
      </p>
      <p className="text-sm text-muted-foreground">
        Aperçu du design en attendant l’accueil&nbsp;: couleurs, typographie et composants.
      </p>
    </section>
  )
}
