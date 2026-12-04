// The wrap player route (issue #5): one prerendered page per theme that has
// a wrap; any other theme (unknown, or not written yet) gets not-found.tsx.
// Composition only: the player and its slide renderers live in _components/.
//
// The params are read inside <Suspense> (#57): with Cache Components and
// Partial Prefetching, the route's App Shell (served on a navigation before
// the wrap is known) is the placeholder, a block of the theme's colour, so a
// tap on a wrap answers at once. A prerendered wrap is served whole and never
// shows it.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { catalogue, getWrap } from '@/content'

import { Player } from './_components/player'
import { PlayerPlaceholder } from './_components/player-placeholder'

export function generateStaticParams() {
  return catalogue.filter((entry) => entry.wrap).map((entry) => ({ theme: entry.theme.id }))
}

export async function generateMetadata({ params }: PageProps<'/wrap/[theme]'>): Promise<Metadata> {
  const wrap = getWrap((await params).theme)
  return wrap ? { title: wrap.title } : {}
}

type Params = PageProps<'/wrap/[theme]'>['params']

async function WrapPlayer({ params }: { params: Params }) {
  const wrap = getWrap((await params).theme)
  if (!wrap) notFound()

  // For « Wrap suivant » (#8): every written wrap, in catalogue order.
  const written = catalogue
    .filter((entry) => entry.wrap)
    .map((entry) => ({ id: entry.theme.id, name: entry.theme.name }))
  return <Player wrap={wrap} written={written} />
}

export default function WrapPage({ params }: PageProps<'/wrap/[theme]'>) {
  return (
    <Suspense fallback={<PlayerPlaceholder />}>
      <WrapPlayer params={params} />
    </Suspense>
  )
}
