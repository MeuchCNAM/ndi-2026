// First launch, top of the screen: who we are in one line, the figure that
// says why (with its source), then the question the chooser answers. Tighter
// on short phones (under 760px tall), so all eight chips clear the pinned
// button without scrolling.
import { ColorDot } from '@/components/ui/color-dot'

import { intro } from '../_content/intro'

export function Intro({ questionId }: { questionId: string }) {
  const { brand, pitch, figure, question } = intro
  return (
    <header className="relative isolate flex flex-col gap-3 pt-8 [@media(max-height:760px)]:gap-2 [@media(max-height:760px)]:pt-4">
      <ColorDot className="absolute top-6 right-0 -z-10 size-12 bg-coral" />
      <ColorDot className="absolute top-16 right-14 -z-10 size-4 bg-lavender" />
      <p className="font-heading text-2xl/none font-black tracking-tight">{brand}</p>
      <p className="pr-16 text-lg/snug text-pretty">{pitch}</p>
      <p className="flex items-baseline gap-3 rounded-3xl bg-night-raised px-4 py-3 text-sm/snug">
        <span className="font-heading text-4xl/none font-black whitespace-nowrap text-coral">
          {figure.value}
        </span>
        <span>
          {figure.label}{' '}
          <a
            href={figure.source.url}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground underline underline-offset-2 hover:no-underline"
          >
            Source&nbsp;: {figure.source.label}
          </a>
        </span>
      </p>
      <h1
        id={questionId}
        className="mt-2 font-heading text-4xl/tight font-black tracking-tight text-balance motion-safe:animate-bounce-in [@media(max-height:760px)]:mt-0 [@media(max-height:760px)]:text-3xl/tight"
      >
        {question}
      </h1>
    </header>
  )
}
