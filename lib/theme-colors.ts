// Each app theme's colour classes (D-011), written out in full so Tailwind
// generates them (a class built from a string at runtime never exists).
// The keys are the token names in app/globals.css (`--theme-oceans`…);
// content/ (D-010) names its themes with the same slugs.
export const themeColors = {
  oceans: { block: 'bg-theme-oceans text-theme-oceans-foreground', dot: 'bg-theme-oceans' },
  energie: { block: 'bg-theme-energie text-theme-energie-foreground', dot: 'bg-theme-energie' },
  sante: { block: 'bg-theme-sante text-theme-sante-foreground', dot: 'bg-theme-sante' },
  nature: { block: 'bg-theme-nature text-theme-nature-foreground', dot: 'bg-theme-nature' },
  climat: { block: 'bg-theme-climat text-theme-climat-foreground', dot: 'bg-theme-climat' },
  espace: { block: 'bg-theme-espace text-theme-espace-foreground', dot: 'bg-theme-espace' },
  alimentation: {
    block: 'bg-theme-alimentation text-theme-alimentation-foreground',
    dot: 'bg-theme-alimentation',
  },
  villes: { block: 'bg-theme-villes text-theme-villes-foreground', dot: 'bg-theme-villes' },
} as const

export type ThemeColor = keyof typeof themeColors
