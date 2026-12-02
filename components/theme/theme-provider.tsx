'use client'

// next-themes on the client: puts `light` or `dark` on <html> (globals.css
// keys the dark tokens on `.dark`) and remembers the choice in localStorage
// under `theme`, which the review subagents set to switch themes.
import { ThemeProvider as NextThemesProvider } from 'next-themes'

export function ThemeProvider(props: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider attribute="class" defaultTheme="system" enableSystem {...props} />
}
