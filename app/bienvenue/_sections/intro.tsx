// First launch, top of the screen: « Bienvenue », what the app is in three
// short lines, the figure that says why (with its source), then the question
// the chooser answers. Everything fits one 390×844 screen (#53); tighter on
// short phones (under 760px tall), where the pinned button rides over the
// chips instead.
import { ColorDot } from '@/components/ui/color-dot'
import { cn } from '@/lib/utils'

import { intro } from '../_content/intro'

// One pastel per concept line: the bullets are decoration, the words carry it.
const DOTS = ['bg-blue', 'bg-lilac', 'bg-pink'] as const

export function Intro({ questionId }: { questionId: string }) {
  const { title, brand, concept, figure, question } = intro
  return (
    <header className="relative isolate flex flex-col gap-3 pt-5 [@media(max-height:760px)]:gap-2 [@media(max-height:760px)]:pt-4">
      <ColorDot className="absolute top-5 right-0 -z-10 size-12 bg-blue" />
      <ColorDot className="absolute top-15 right-14 -z-10 size-4 bg-lilac" />
      <h1 className="font-heading font-black tracking-tight">
        <span className="block text-5xl/none [@media(max-height:760px)]:text-4xl/none">
          {title}
        </span>
        <span className="mt-1 block text-lg/tight">{brand}</span>
      </h1>
      <ul className="flex flex-col gap-1.5 text-base/snug text-pretty [@media(max-height:760px)]:gap-1 [@media(max-height:760px)]:text-sm/snug">
        {concept.map((line, i) => (
          <li key={line} className="flex gap-3">
            <ColorDot
              className={cn(
                'mt-1.5 size-2.5 shrink-0 [@media(max-height:760px)]:mt-1.25',
                DOTS[i % DOTS.length],
              )}
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>
      {/* A two-column grid on one left edge: the figure, centred on the two
          lines of its label, then the source across both columns under them. */}
      <p className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1.5 rounded-card bg-pink px-5 py-3 text-sm/snug text-pink-foreground">
        <span className="font-heading text-4xl/none font-black whitespace-nowrap">
          {figure.value}
        </span>
        <span>{figure.label}</span>
        <a
          href={figure.source.url}
          target="_blank"
          rel="noreferrer"
          className="col-span-2 -my-2 w-fit py-2.5 text-muted-foreground link-line focus-ring"
        >
          Source&nbsp;: {figure.source.label}
        </a>
      </p>
      <h2
        id={questionId}
        className="font-heading text-2xl/tight font-black tracking-tight text-balance motion-safe:animate-bounce-in [@media(max-height:760px)]:text-xl/tight"
      >
        {question}
      </h2>
    </header>
  )
}
