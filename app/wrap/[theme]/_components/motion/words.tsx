// A title that arrives word by word (#41), in the slide's title style (#50,
// motion/title-styles). Words split on plain spaces only, so a non-breaking
// space keeps « maintenant ? » together. The split words are `aria-hidden`;
// the heading's name is the whole title, in an `sr-only` twin. A word only
// breaks when enlarged text makes it wider than the screen (#86).
import { Fragment } from 'react'

import { cn } from '@/lib/utils'

import { wordAt } from './delay'
import { wordMotion } from './title-styles'
import type { SlideMotion } from './variants'

type WordsProps = { text: string; at?: number; title: SlideMotion['title'] }

export function Words({ text, at = 0, title }: WordsProps) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, i) => {
          const { className, style } = wordMotion(title, i, wordAt(at, i))
          return (
            <Fragment key={i}>
              {i > 0 ? ' ' : null}
              <span
                className={cn('inline-block max-w-full wrap-break-word', className)}
                style={style}
              >
                {word}
              </span>
            </Fragment>
          )
        })}
      </span>
    </>
  )
}
