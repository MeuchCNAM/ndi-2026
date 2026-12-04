'use client'

// The app's navigation below `lg` (issue #12, D-023): Accueil, Mon musée,
// Mes thèmes, within thumb reach on every screen but the full-screen wrap
// player and the first launch. From `lg` the top bar (top-nav.tsx) takes over.
//
// - Phone: a bar across the bottom of the screen, icons above their labels.
// - Tablet (`md`): a floating pill bar, centred, 24px above the bottom, with
//   52px pills; the current one is the `pop` pill. A 2px line, not a
//   shadow (D-015 keeps shadows out of the design), sets it off the page.
//
// Sticky (not fixed) as the app frame's last child: it stays pinned to the
// bottom of the viewport while taking its own room in the flow, so no page
// needs bottom padding to keep its content out from under it.
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { MuseeBadge } from './musee-badge'
import { isCurrent, isNavHidden, navItems } from './nav-items'

const NAV =
  'sticky bottom-0 z-40 mt-auto border-t-2 bg-raised pb-[env(safe-area-inset-bottom)] md:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] md:mb-6 md:self-center md:rounded-full md:border-2 md:border-line md:p-1.5 lg:hidden'

// The current page is styled from aria-current, so what screen readers hear
// and what is seen can't drift apart. `tap`: hover steps, press sinks
// (D-014); the pill deepens on press too, which is what shows under reduced
// motion. On the phone the pill is the icon's; on a tablet, the whole link's.
const LINK =
  'group flex min-h-14 tap flex-col items-center justify-center gap-1 rounded-card text-sm font-semibold text-muted-foreground focus-ring hover:text-foreground aria-[current=page]:font-bold aria-[current=page]:text-foreground md:h-13 md:min-h-0 md:flex-row md:gap-2 md:rounded-full md:px-5.5 md:text-base md:text-foreground md:not-aria-[current=page]:hover:bg-ink/10 md:not-aria-[current=page]:active:bg-ink/20 md:aria-[current=page]:bg-pop md:aria-[current=page]:text-pop-foreground'

const ICON =
  'relative flex h-8 w-14 items-center justify-center rounded-full transition-colors group-hover:bg-foreground/10 group-active:bg-foreground/20 group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground md:h-auto md:w-auto md:bg-transparent md:group-hover:bg-transparent md:group-active:bg-transparent md:group-aria-[current=page]:bg-transparent'

export function BottomNav() {
  const pathname = usePathname()
  if (isNavHidden(pathname)) return null

  return (
    <nav aria-label="Navigation principale" data-slot="bottom-nav" className={NAV}>
      <ul className="grid grid-cols-3 gap-1 px-2 py-1.5 md:flex md:p-0">
        {navItems.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent(pathname, href) ? 'page' : undefined}
              className={LINK}
            >
              <span className={ICON}>
                <Icon aria-hidden className="size-5" />
                {href === '/musee' && <MuseeBadge className="md:hidden" />}
              </span>
              {label}
              {href === '/musee' && <MuseeBadge variant="count" className="hidden md:grid" />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
