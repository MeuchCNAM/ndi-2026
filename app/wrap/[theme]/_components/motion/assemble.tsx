// A figure that assembles (#50): each character flies in from alternate
// sides, above then below, turned, and lands in place, 50ms apart. Like
// <RollingValue>, the pieces are `aria-hidden` and screen readers get the
// value as written from an `sr-only` twin; at rest the pieces are the value.
import { fly, side } from './fly'

/** Between two characters. */
const CHAR_STEP = 50

export function Assemble({ value, at = 0 }: { value: string; at?: number }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex tabular-nums">
        {[...value].map((char, i) => (
          // `pre`: a flex item would drop the space of « 22 Md$ ».
          <span
            key={i}
            className="inline-block whitespace-pre motion-safe:animate-fly"
            style={fly(
              { x: `${side(i) * 0.9}em`, y: `${side(i + 1) * 0.5}em`, r: `${side(i) * 25}deg` },
              at + i * CHAR_STEP,
            )}
          >
            {char}
          </span>
        ))}
      </span>
    </>
  )
}
