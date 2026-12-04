'use client'
// Under the ending card: « Partager ma carte » (use-share-card.ts) and
// « Wrap suivant », the next wrap among the user's themes, then the others
// (lib/next-wrap.ts); none left: back home. They rise last, once the card
// has arrived. The status line says what the share did, where it fell back.
import { ArrowRight, Share2 } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import type { ThemeId } from '@/content/types'
import { useStore } from '@/hooks/use-store'
import { nextWrap } from '@/lib/next-wrap'

import type { WrittenWrap } from '../card-content'
import { delay, START } from '../motion/delay'
import { useShareCard } from './use-share-card'

type EndActionsProps = { theme: ThemeId; name: string; written: readonly WrittenWrap[] }

/** The labels wrap at 200 % text instead of running off the side (#86). */
const WRAPS = 'h-auto min-h-14 py-2 text-center whitespace-normal short:min-h-12'

export function EndActions({ theme, name, written }: EndActionsProps) {
  const { state, ready } = useStore()
  const { share, message } = useShareCard(theme, name)
  // Before the store is read, the catalogue order stands in for the user's.
  const next = nextWrap(theme, ready ? state.themes : [], written)

  return (
    <div className="flex flex-col gap-3 short:gap-2">
      {/* The entrance on a wrapper: the buttons' own transform is their press (`tap`). */}
      <div className="flex flex-col motion-safe:animate-rise" style={delay(START + 1750)}>
        <Button size="lg" onClick={share} className={WRAPS}>
          <Share2 aria-hidden />
          Partager ma carte
        </Button>
      </div>
      <div className="flex flex-col motion-safe:animate-rise" style={delay(START + 1850)}>
        <Button asChild size="lg" variant="secondary" className={WRAPS}>
          <Link href={next ? `/wrap/${next.id}` : '/'}>
            {next ? `Wrap suivant : ${next.name}` : 'Retour à l’accueil'}
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
      <output className="block min-h-5 text-center text-sm font-semibold">{message}</output>
    </div>
  )
}
