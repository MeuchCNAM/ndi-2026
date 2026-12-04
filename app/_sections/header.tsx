// Home's header: the app's name and its promise, on one line each. From `lg`
// the top bar shows both (D-023), so here they stay for screen readers only.
export function Header() {
  return (
    <header className="flex flex-col gap-1 px-5 pt-10 md:px-0 lg:sr-only">
      <h1 className="font-heading text-4xl/none font-black tracking-tight motion-safe:animate-bounce-in">
        Munch
      </h1>
      <p className="text-base text-muted-foreground">
        Le musée vivant des réussites, 2006&nbsp;→&nbsp;2046
      </p>
    </header>
  )
}
