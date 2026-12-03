// Showcase of the eight theme colours: one flat block each, with its text
// colour (≥ 7:1, ratios in globals.css), and the chip + dot that names a
// theme on the night background.
import { Chip } from '@/components/ui/chip'
import { ColorDot } from '@/components/ui/color-dot'
import { Tick } from '@/components/ui/tick'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

import { showcaseThemes } from '../_content/themes'

export function Themes() {
  return (
    <section aria-labelledby="themes-title" className="flex flex-col gap-4 p-6">
      <h2 id="themes-title" className="font-heading text-3xl font-bold">
        Une couleur par thème
      </h2>
      <ul className="grid grid-cols-2 gap-3">
        {showcaseThemes.map(({ color, name }, index) => (
          <li
            key={color}
            className={cn(
              'flex min-h-24 flex-col justify-between gap-3 rounded-3xl px-6 py-4 on-color',
              themeColors[color].block,
            )}
          >
            {/* One block shows the "chosen" state, as onboarding will. */}
            {index === 0 ? <Tick label="Choisi" className="bg-night text-cream" /> : <span />}
            <span className="font-heading text-lg font-bold tracking-tight">{name}</span>
          </li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-2" aria-label="Thèmes en pastilles">
        {showcaseThemes.map(({ color, name }) => (
          <li key={color}>
            <Chip>
              <ColorDot className={themeColors[color].dot} />
              {name}
            </Chip>
          </li>
        ))}
      </ul>
    </section>
  )
}
