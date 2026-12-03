// A theme with no wrap (unknown, or not written yet): say so and lead home.
import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function WrapNotFound() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center gap-6 px-6">
      <h1 className="font-heading text-5xl/tight font-black text-balance">
        Ce wrap n’existe pas encore
      </h1>
      <p className="text-lg text-muted-foreground">Les wraps déjà écrits sont sur l’accueil.</p>
      <Button asChild>
        <Link href="/">Voir tous les wraps</Link>
      </Button>
    </main>
  )
}
