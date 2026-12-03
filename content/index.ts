/*
 * The museum's catalogue: the eight themes in order, and lookups for wraps
 * and projects. Pages import from here, never from a theme's folder.
 *
 * Every theme's folder already exists and is imported below: a theme agent
 * fills its own `content/<id>/` and never needs to edit this file.
 */
import { alimentation } from './alimentation'
import { climat } from './climat'
import { energie } from './energie'
import { espace } from './espace'
import { nature } from './nature'
import { oceans } from './oceans'
import { sante } from './sante'
import type { Project, Theme, ThemeId, Wrap } from './types'
import { villes } from './villes'

/** The eight themes, in the order onboarding and home show them. */
export const themes: readonly Theme[] = [
  { id: 'oceans', name: 'Océans', emoji: '🌊' },
  { id: 'energie', name: 'Énergie', emoji: '⚡' },
  { id: 'sante', name: 'Santé', emoji: '🩺' },
  { id: 'nature', name: 'Nature', emoji: '🌿' },
  { id: 'climat', name: 'Climat', emoji: '🌡️' },
  { id: 'espace', name: 'Espace', emoji: '🚀' },
  { id: 'alimentation', name: 'Alimentation', emoji: '🌾' },
  { id: 'villes', name: 'Villes', emoji: '🏙️' },
]

const WRAPS: Record<ThemeId, Wrap | null> = {
  oceans,
  energie,
  sante,
  nature,
  climat,
  espace,
  alimentation,
  villes,
}

/**
 * Every theme with its wrap, in order. `wrap: null` means not written yet:
 * show the theme as « Bientôt ».
 */
export const catalogue: readonly { theme: Theme; wrap: Wrap | null }[] = themes.map((theme) => ({
  theme,
  wrap: WRAPS[theme.id],
}))

/** The wrap of a theme, or undefined (unknown id, or not written yet). Takes a route param as is. */
export function getWrap(themeId: string): Wrap | undefined {
  return catalogue.find((entry) => entry.theme.id === themeId)?.wrap ?? undefined
}

/** A project by id, from any wrap (Mon musée stores ids), or undefined. */
export function getProject(id: string): Project | undefined {
  for (const { wrap } of catalogue) {
    const project = wrap?.projects.find((p) => p.id === id)
    if (project) return project
  }
  return undefined
}
