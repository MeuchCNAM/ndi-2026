// A pill label (cute-alism, D-011): a theme name with its colour dot, a tag,
// a small status. `asChild` puts the chip's look on a button or link
// (onboarding's theme picker), which then needs its own 44px height and the
// `tap` utility for its hover and press. Text never goes under 14px (taste:
// nothing under 13px), so there is one chip size.
import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '@/lib/utils'

const chipVariants = cva(
  'inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-sm font-semibold whitespace-nowrap focus-ring transition-colors',
  {
    variants: {
      variant: {
        // Drawn in the current text colour: works on the ground and on colour.
        outline: 'border-current bg-transparent text-current',
        // A filled pill: pass the colour pair, `bg-theme-nature text-theme-nature-foreground`.
        solid: 'border-transparent',
        // A label, not a control: the dot and the words, no outline, so it
        // never reads as a button (the project slide's « Projet à suivre »).
        bare: 'border-transparent bg-transparent px-0 text-current',
      },
    },
    defaultVariants: { variant: 'outline' },
  },
)

export function Chip({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof chipVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span'
  return <Comp data-slot="chip" className={cn(chipVariants({ variant, className }))} {...props} />
}
