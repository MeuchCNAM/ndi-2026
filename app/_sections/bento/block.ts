// The look the bento's blocks share: one card radius, the same padding, a
// small label on top and a huge Fraunces figure at the bottom (D-011, D-014).
// Class strings only, so each block stays the element it needs to be (a
// link, or a plain section).
export const BLOCK = 'relative isolate flex flex-col overflow-hidden rounded-card p-4'
export const SMALL = 'min-h-37.5'
// Série and Mon musée from `md` (#131): 200px side by side, then stacked
// beside the wrap of the day at `lg`, sharing its height; label, figure and
// footer spread from top to bottom.
export const WIDE =
  'md:h-50 md:justify-between md:px-6 md:py-5.5 lg:col-span-4 lg:h-auto lg:px-7 lg:py-6'
export const LABEL = 'text-sm font-semibold'
// The figure and its caption: stacked at the bottom on a phone, on one
// baseline from `md`.
export const ROW = 'mt-auto flex flex-col md:mt-0 md:flex-row md:items-baseline md:gap-2.5'
export const FIGURE = 'font-heading text-6xl/none font-black tracking-tight lg:text-7xl/none'
export const CAPTION = 'mt-1 text-sm/snug font-semibold md:mt-0 md:text-base'
// A linked block lifts 2px on hover and sinks on press (`tap`, `tap-lift`);
// an inset ring darkens a step too, which is what shows under reduced motion
// (a ring, not a border: a border would show a rim of the block's colour
// around the decorative circle cut by the corner).
// Its focus ring is drawn outside it, on the page's ground (no `on-color`).
export const LINKED =
  'tap tap-lift focus-ring ring-2 ring-transparent ring-inset hover:ring-ink/50 active:ring-ink/70'
