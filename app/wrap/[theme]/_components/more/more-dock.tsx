'use client'
// « En savoir plus » docked on a desktop (#132): in place of the stage's
// right column, beside the card, instead of a sheet over it. Still the
// panel's Radix dialog, but non-modal: no dimming, no focus trap, the card
// stays in view. Escape closes it and focus goes back to the pill; so does
// a click anywhere else (turning the page included).
import { BookOpen, X } from 'lucide-react'
import { Dialog } from 'radix-ui'

import { Button } from '@/components/ui/button'

import { MoreBody } from './more-body'
import type { More } from './more-content'

export function MoreDock({ more, dock }: { more: More; dock: HTMLElement }) {
  return (
    <Dialog.Portal container={dock}>
      <Dialog.Content
        aria-describedby={undefined}
        className="flex min-h-0 flex-1 scrollbar-thin [scrollbar-color:var(--line)_transparent] flex-col gap-5 overflow-y-auto overscroll-contain rounded-card border-3 border-ink bg-paper px-7 py-6 text-base text-ink motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-right-4"
      >
        <div className="flex items-center justify-between gap-4">
          <Dialog.Title className="flex items-center gap-2 font-heading text-3xl/tight font-black tracking-tight">
            <BookOpen aria-hidden className="size-6" />
            En savoir plus
          </Dialog.Title>
          <Dialog.Close asChild>
            <Button variant="outline" size="icon-sm" aria-label="Fermer le panneau">
              <X aria-hidden />
            </Button>
          </Dialog.Close>
        </div>
        <MoreBody more={more} />
        <p className="mt-auto text-sm text-muted-foreground">
          Échap ferme le panneau. La carte reste où tu en étais.
        </p>
      </Dialog.Content>
    </Dialog.Portal>
  )
}
