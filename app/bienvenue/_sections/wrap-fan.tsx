// Step 1's picture (#82): three story cards fanned out like a wrap about to
// open, the front one with a story's progress segments and the span of the
// museum. Decorative (the lead says the same in words), so `aria-hidden`.
// Entrance: the back cards drift in from the sides, the front one is slapped
// down like the wrap's ending card (D-016: each lands on its resting style,
// and the fan's tilt is the `rotate` property, apart from the keyframes'
// `transform`, so it holds under reduced motion and after the bounce).
export function WrapFan() {
  return (
    <div
      aria-hidden
      className="relative h-56 w-44 short:h-36 short:w-28 [@media(min-height:800px)]:h-64 [@media(min-height:800px)]:w-50"
    >
      <div className="absolute inset-0 -translate-x-1/3 -rotate-12 rounded-card bg-blue [--drift-x:-60%] [--drift-y:20%] motion-safe:animate-drift" />
      <div className="absolute inset-0 translate-x-1/3 rotate-12 rounded-card bg-lilac [--drift-x:60%] [--drift-y:20%] motion-safe:animate-drift motion-safe:delay-in-60" />
      <div className="absolute inset-0 flex -rotate-2 flex-col justify-between rounded-card border-2 border-ink bg-pop p-3 text-pop-foreground motion-safe:animate-slap motion-safe:delay-in-140 short:p-2">
        <div className="flex gap-1">
          <span className="h-1 flex-1 rounded-full bg-ink" />
          <span className="h-1 flex-1 rounded-full bg-ink/25" />
          <span className="h-1 flex-1 rounded-full bg-ink/25" />
        </div>
        <span className="size-10 self-end rounded-full bg-ink short:size-6" />
        <p className="font-heading leading-none font-black tracking-tight">
          <span className="block text-4xl short:text-2xl">2006</span>
          <span className="block text-2xl short:text-lg">→ 2046</span>
        </p>
      </div>
    </div>
  )
}
