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
      <ColorDot className="absolute top-6 right-0 -z-10 size-12 bg-blue" />
      <ColorDot className="absolute top-16 right-14 -z-10 size-4 bg-lavender" />
      <p className="font-heading text-2xl/none font-black tracking-tight">{brand}</p>
      <p className="pr-16 text-lg/snug text-pretty [@media(max-height:760px)]:text-base/snug">
        {pitch}
      </p>
      <p className="flex items-baseline gap-3 rounded-card bg-pink px-5 py-4 text-base/snug text-pink-foreground [@media(max-height:760px)]:py-3 [@media(max-height:760px)]:text-sm/snug">
        <span className="font-heading text-4xl/none font-black whitespace-nowrap [@media(max-height:760px)]:text-3xl/none">
          {figure.value}
        </span>
        <span>
          {figure.label}
          <a
            href={figure.source.url}
            target="_blank"
            rel="noreferrer"
            className="mt-1 block w-fit py-1 text-sm text-muted-foreground link-line focus-ring [@media(max-height:760px)]:ml-1 [@media(max-height:760px)]:inline"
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
