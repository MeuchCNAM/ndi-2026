// The look the bento's blocks share: one card radius, the same padding, a
// small label on top and a huge Fraunces figure at the bottom (D-011, D-014).
// Class strings only, so each block stays the element it needs to be (a
// link, or a plain section).
export const BLOCK = 'relative isolate flex flex-col overflow-hidden rounded-card p-4'
export const SMALL = 'min-h-37.5'
export const LABEL = 'text-sm font-semibold'
export const FIGURE = 'mt-auto font-heading text-6xl/none font-black tracking-tight'
export const CAPTION = 'mt-1 text-sm/snug font-semibold'
// A linked block lifts 2px on hover and sinks on press (`tap`, `tap-lift`);
// an inset ring darkens a step too, which is what shows under reduced motion
// (a ring, not a border: a border would show a rim of the block's colour
// around the decorative circle cut by the corner).
// Its focus ring is drawn outside it, on the page's ground (no `on-color`).
export const LINKED =
  'tap tap-lift focus-ring ring-2 ring-transparent ring-inset hover:ring-night/25 active:ring-night/45'
