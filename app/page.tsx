// Placeholder home page until the subject is revealed (T-01): it proves the
// stack (tokens, both themes, shadcn) and gives e2e something to load.
import { ThemeToggle } from '@/components/theme/theme-toggle'

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-muted-foreground">Nuit de l’Info 2026</p>
        <ThemeToggle />
      </header>
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight text-balance">
          Le sujet arrive au coucher du soleil.
        </h1>
        <p className="text-lg text-muted-foreground">
          Le dépôt est prêt : les agents attendent leurs tâches dans <code>docs/backlog.md</code>.
        </p>
      </section>
    </main>
  )
}
