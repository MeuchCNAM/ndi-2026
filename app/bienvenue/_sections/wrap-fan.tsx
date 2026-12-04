// Step 1's picture (#82): three story cards fanned out like a wrap about to
// open, the front one with a story's progress segments and the span of the
// museum. Decorative (the lead says the same in words), so `aria-hidden`.
// Entrance: the back cards drift in from the sides, the front one is slapped
// down like the wrap's ending card (D-016: each lands on its resting style,
// and the fan's tilt is the `rotate` property, apart from the keyframes'
// `transform`, so it holds under reduced motion and after the bounce).
// The same picture scales up from `md` (#129): about 272×440 on a tablet
// (216×352 under 1100px tall, so an iPad in Safari keeps the button on
// screen), 320×520 on a desktop (216×352 again under `xl`, where the six
// columns are too narrow for the big fan). Under 500px tall (200 % zoom on a
// desktop, #139) it shrinks once more, so the button stays on screen.
export function WrapFan() {
  return (
    <div
      aria-hidden
      className="relative h-56 w-44 md:h-110 md:w-68 lg:h-130 lg:w-80 lg:max-xl:h-88 lg:max-xl:w-54 max-md:short:h-36 max-md:short:w-28 max-md:shorter:h-24 max-md:shorter:w-20 md:max-lg:[@media(max-height:1099px)]:h-88 md:max-lg:[@media(max-height:1099px)]:w-54 max-md:[@media(min-height:800px)]:h-64 max-md:[@media(min-height:800px)]:w-50"
    >
      <div className="absolute inset-0 -translate-x-1/3 -rotate-12 rounded-card bg-blue [--drift-x:-60%] [--drift-y:20%] motion-safe:animate-drift lg:-translate-x-1/4" />
      <div className="absolute inset-0 translate-x-1/3 rotate-12 rounded-card bg-lilac [--drift-x:60%] [--drift-y:20%] motion-safe:animate-drift motion-safe:delay-in-60 lg:translate-x-1/4" />
      <div className="absolute inset-0 flex -rotate-2 flex-col justify-between rounded-card border-2 border-ink bg-pop p-3 text-pop-foreground motion-safe:animate-slap motion-safe:delay-in-140 md:border-3 md:p-5 lg:p-6 lg:max-xl:p-5 max-md:short:p-2">
        <div className="flex gap-1 md:gap-1.5">
          <span className="h-1 flex-1 rounded-full bg-ink md:h-1.5" />
          <span className="h-1 flex-1 rounded-full bg-ink/25 md:h-1.5" />
          <span className="h-1 flex-1 rounded-full bg-ink/25 md:h-1.5" />
        </div>
        <span className="size-10 self-end rounded-full bg-ink md:size-14 lg:size-16 lg:max-xl:size-14 max-md:short:size-6 max-md:shorter:hidden" />
        <p className="font-heading leading-none font-black tracking-tight">
          <span className="block text-4xl md:text-7xl lg:text-8xl lg:max-xl:text-6xl max-md:short:text-2xl max-md:shorter:text-lg md:max-lg:[@media(max-height:1099px)]:text-6xl">
            2006
          </span>
          <span className="block text-2xl md:text-4xl lg:text-5xl lg:max-xl:text-4xl max-md:short:text-lg max-md:shorter:text-sm">
            → 2046
          </span>
        </p>
      </div>
    </div>
  )
}
