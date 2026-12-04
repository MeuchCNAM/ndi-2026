// The app's three places (issue #12), shared by the bottom bar (phone and
// tablet) and the top bar (desktop, D-023), and the screens that hide them.
import { House, Landmark, Shapes, type LucideIcon } from 'lucide-react'

type NavItem = { href: string; label: string; icon: LucideIcon }

export const navItems: NavItem[] = [
  { href: '/', label: 'Accueil', icon: House },
  { href: '/musee', label: 'Mon musée', icon: Landmark },
  { href: '/themes', label: 'Mes thèmes', icon: Shapes },
]

// Screens that own the whole viewport: the wrap player, and the first launch
// (the onboarding leads to the home on its own).
export function isNavHidden(pathname: string) {
  return (
    pathname === '/bienvenue' ||
    pathname.startsWith('/bienvenue/') ||
    pathname === '/wrap' ||
    pathname.startsWith('/wrap/')
  )
}

export function isCurrent(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}
