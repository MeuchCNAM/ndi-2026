// A title that arrives word by word (#41): each word rises half a line with
// a small tilt and bounces into place. Words split on plain spaces only, so a
// non-breaking space keeps « maintenant ? » together. The split words are
// `aria-hidden`; the heading's name is the whole title, in an `sr-only` twin.
import { Fragment } from 'react'

import { delay, wordAt } from './delay'

export function Words({ text, at = 0 }: { text: string; at?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, i) => (
          <Fragment key={i}>
            {i > 0 ? ' ' : null}
            <span className="inline-block motion-safe:animate-word" style={delay(wordAt(at, i))}>
              {word}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  )
}
