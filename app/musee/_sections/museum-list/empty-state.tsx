'use client'
// Nothing followed yet: where projects come from, and the way there (today's
// wrap, as home picks it). A lilac block, like home's Mon musée.
import { Play } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { ColorDot } from '@/components/ui/color-dot'
import { useTodayPick } from '@/hooks/use-today-pick'

export function EmptyState() {
  const { pick } = useTodayPick()
  return (
    <section
      aria-labelledby="empty-title"
      className="relative isolate mx-5 flex max-w-xl flex-col gap-3 overflow-hidden rounded-card bg-lilac p-5 text-lilac-foreground"
    >
      <ColorDot className="absolute -top-10 -right-10 -z-10 size-32 bg-pink" />
      <h2 id="empty-title" className="pr-16 font-heading text-3xl/tight font-black tracking-tight">
        Suis un projet depuis un wrap
      </h2>
      <p className="text-base/snug font-semibold">
        Dans chaque wrap, les projets de 2026 à 2046 ont un bouton «&nbsp;Suivre ce projet&nbsp;».
        Ceux que tu suis arrivent ici, avec leur prochaine étape.
      </p>
      {pick ? (
        <Button asChild variant="ink" className="mt-2 self-start">
          <Link href={`/wrap/${pick.theme.id}`}>
            <Play aria-hidden className="size-4 fill-current" />
            Lancer le wrap du jour
          </Link>
        </Button>
      ) : null}
    </section>
  )
}
