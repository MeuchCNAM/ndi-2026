// Mon musée's title, as home's: huge Fraunces, one line under it. The title
// takes focus when an undo bar it had focus in goes away (museum-list).
export const TITLE_ID = 'musee-title'

export function Header() {
  return (
    <header className="flex flex-col gap-1 px-5 pt-10 md:shrink-0 md:px-0">
      <h1
        id={TITLE_ID}
        tabIndex={-1}
        className="font-heading text-4xl/none font-black tracking-tight outline-none motion-safe:animate-bounce-in md:text-5xl/none lg:text-6xl/none"
      >
        Mon musée
      </h1>
      <p className="text-base text-muted-foreground md:text-lg">
        Les projets que tu suis, étape par étape
      </p>
    </header>
  )
}
