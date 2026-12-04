'use client'

// The app's navigation (issue #12): a bottom bar on a phone, a top bar from
// `lg` (#106). The layout renders one of each, before and after the page, so
// Tab meets it where it is seen; CSS hides the other. The bottom bar: Accueil, Mon musée, Mes thèmes, within
// thumb reach on every screen but the full-screen wrap player and the first
// launch. Sticky (not fixed) as the app frame's last child: it stays pinned
// to the bottom of the viewport while taking its own room in the flow, so no
// page needs bottom padding to keep its content out from under it, and it
// stays inside the phone column on its own.
import { House, Landmark, Shapes, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/utils'

type NavItem = { href: string; label: string; icon: LucideIcon }

const items: NavItem[] = [
  { href: '/', label: 'Accueil', icon: House },
  { href: '/musee', label: 'Mon musée', icon: Landmark },
  { href: '/themes', label: 'Mes thèmes', icon: Shapes },
]

// Screens that own the whole viewport: the wrap player, and the first launch
// (the onboarding leads to the home on its own).
function isHidden(pathname: string) {
  return (
    pathname === '/bienvenue' ||
    pathname.startsWith('/bienvenue/') ||
    pathname === '/wrap' ||
    pathname.startsWith('/wrap/')
  )
}

function isCurrent(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

type BottomNavProps = {
  /** `top`: the wide screen's bar. */
  placement?: 'top' | 'bottom'
  // Slot for the « Nouvelle étape » dot on Mon musée (issue #11), rendered
  // inside its link, on the icon's top-right corner, before the label. It
  // carries its own screen-reader text (« Nouvelle étape dans »), so the
  // link's name says it.
  museeBadge?: React.ReactNode
}

const PLACES = {
  bottom: 'bottom-0 mt-auto border-t-2 pb-[env(safe-area-inset-bottom)] lg:hidden',
  top: 'top-0 hidden border-b-2 lg:block',
}

export function BottomNav({ placement = 'bottom', museeBadge }: BottomNavProps) {
  const pathname = usePathname()
  if (isHidden(pathname)) return null

  return (
    <nav
      aria-label="Navigation principale"
      data-slot={`${placement}-nav`}
      className={cn('sticky z-40 bg-night-raised', PLACES[placement])}
    >
      <ul className="grid grid-cols-3 gap-1 px-2 py-1.5 lg:flex lg:justify-center lg:gap-3">
        {items.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent(pathname, href) ? 'page' : undefined}
              // The current page is styled from aria-current, so what screen
              // readers hear and what is seen can't drift apart.
              // `tap`: hover steps, press sinks (D-014); the pill deepens on
              // press too, which is what shows under reduced motion.
              className="group flex min-h-14 tap flex-col items-center justify-center gap-1 rounded-card text-sm font-semibold text-muted-foreground focus-ring hover:text-foreground aria-[current=page]:font-bold aria-[current=page]:text-foreground lg:min-h-12 lg:flex-row lg:gap-2 lg:px-4"
            >
              <span className="relative flex h-8 w-14 items-center justify-center rounded-full transition-colors group-hover:bg-foreground/10 group-active:bg-foreground/20 group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground">
                <Icon aria-hidden className="size-5" />
                {href === '/musee' && museeBadge}
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
