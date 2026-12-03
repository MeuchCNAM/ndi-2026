// The eight themes as the design showcase names them. The real theme list
// belongs to content/ (D-010); this goes away with the showcase.
import type { ThemeColor } from '@/lib/theme-colors'

type ShowcaseTheme = { color: ThemeColor; name: string }

export const showcaseThemes: ShowcaseTheme[] = [
  { color: 'oceans', name: 'Océans' },
  { color: 'energie', name: 'Énergie' },
  { color: 'sante', name: 'Santé' },
  { color: 'nature', name: 'Nature' },
  { color: 'climat', name: 'Climat' },
  { color: 'espace', name: 'Espace' },
  { color: 'alimentation', name: 'Alimentation' },
  { color: 'villes', name: 'Villes' },
]
