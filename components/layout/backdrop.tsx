// The desktop sides around the phone column (issue #47, D-015): three large
// palette blobs, blurred into a soft wash, drifting very slowly behind the
// app. Decorative only (aria-hidden, no pointer events), and not rendered at
// all below `sm`, where the column fills the screen.
//
// Cost: one blurred layer. The blur sits on a still child of the one moving
// element (a CSS transform loop, `will-change: transform`), so Chrome bakes
// the blurred picture into that layer once and the compositor only slides
// it. Keep it that way: blur on the moving element itself re-runs the blur
// every frame (10 fps in a 4x CPU-throttled run). No per-frame JS; it rests
// under reduced motion, and `display: none` below `sm` costs nothing.
//
// The tint layer on top is the player's hook (see app-frame.tsx): it fills
// with `--backdrop` when a page sets it, and crossfades on change. A still
// grain on top keeps the blur from banding into rings.
//
// From `md` (D-023) the blobs and grain go: the frame drops the column, and
// what is left of the backdrop is the tint alone, at full strength, so the
// player's screen is one solid slide colour.
export function Backdrop() {
  return (
    <div
      aria-hidden
      data-slot="backdrop"
      className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden sm:block"
    >
      <div className="absolute -inset-1/4 motion-safe:animate-backdrop-drift motion-safe:will-change-transform md:hidden">
        <div className="absolute inset-0 blur-[7rem]">
          <div className="absolute top-1/4 left-1/6 size-[38vmax] rounded-full bg-blue" />
          <div className="absolute top-1/6 right-1/5 size-[34vmax] rounded-full bg-lilac" />
          <div className="absolute bottom-1/5 left-2/5 size-[36vmax] rounded-full bg-pink" />
        </div>
      </div>
      <div className="absolute inset-0 bg-(--backdrop) opacity-85 transition-colors duration-700 ease-ui md:opacity-100" />
      <div className="absolute inset-0 grain md:hidden" />
    </div>
  )
}
