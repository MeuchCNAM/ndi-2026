// The « Munch » wordmark that heads both first-launch steps from `md`
// (#129, #141): there is no top bar there, so this names the app. Hidden on a
// phone, where the column has no room for it, and from screen readers: each
// step's h1 and title already name the app, the wordmark is the picture.
export function Wordmark() {
  return (
    <span aria-hidden className="hidden font-heading text-3xl font-black tracking-tight md:block">
      Munch
    </span>
  )
}
