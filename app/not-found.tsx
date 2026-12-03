// Any unknown address. Ours rather than Next's default, which is in English
// and follows the OS dark mode: white text on our light ground (D-015).
import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center gap-6 px-6">
      <h1 className="font-heading text-5xl/tight font-black text-balance">
        Cette page n’existe pas
      </h1>
      <p className="text-lg text-muted-foreground">Les wraps sont sur l’accueil.</p>
      <Button asChild>
        <Link href="/">Revenir à l’accueil</Link>
      </Button>
    </main>
  )
}
