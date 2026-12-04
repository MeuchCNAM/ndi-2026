'use client'

// The app's navigation from `lg` (D-023): a top bar across the window, the
// « Munch » wordmark and its tagline on the left, the three places on the
// right as pills, the current one in `pop`, and Mon musée's count of new
// steps. Below `lg`, CSS hides it and the bottom bar (bottom-nav.tsx) shows.
// The layout renders it before the page, so Tab meets it where it is seen.
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { MuseeBadge } from './musee-badge'
import { isCurrent, isNavHidden, navItems } from './nav-items'

// `tap`: hover steps, press sinks (D-014); the pill tints on hover and
// deepens on press, which is what shows under reduced motion.
const PILL =
  'flex h-11 tap items-center gap-2 rounded-full px-4.5 text-base font-semibold focus-ring not-aria-[current=page]:hover:bg-ink/10 not-aria-[current=page]:active:bg-ink/20 aria-[current=page]:bg-pop aria-[current=page]:font-bold aria-[current=page]:text-pop-foreground'

export function TopNav() {
  const pathname = usePathname()
  if (isNavHidden(pathname)) return null

  return (
    <header
      data-slot="top-nav"
      className="sticky top-0 z-40 hidden border-b-2 border-line bg-raised lg:block"
    >
      <div className="page-wide flex h-18 items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-3 rounded-sm focus-ring">
          <span className="font-heading text-3xl font-black tracking-tight">Munch</span>
          {/* Hidden from screen readers: the link is named « Munch », and home
              keeps the tagline in its own title. */}
          <span aria-hidden className="text-sm text-muted-foreground">
            Le musée vivant des réussites, 2006&nbsp;→&nbsp;2046
          </span>
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="flex gap-2">
            {navItems.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isCurrent(pathname, href) ? 'page' : undefined}
                  className={PILL}
                >
                  <Icon aria-hidden className="size-4.5" />
                  {label}
                  {href === '/musee' && <MuseeBadge variant="count" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
