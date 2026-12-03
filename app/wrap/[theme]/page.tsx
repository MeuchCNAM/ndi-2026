// The wrap player route (issue #5): one prerendered page per theme that has
// a wrap; any other theme (unknown, or not written yet) is a 404.
// Composition only: the player and its slide renderers live in _components/.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { catalogue, getWrap } from '@/content'

import { Player } from './_components/player'

export function generateStaticParams() {
  return catalogue.filter((entry) => entry.wrap).map((entry) => ({ theme: entry.theme.id }))
}

export async function generateMetadata({ params }: PageProps<'/wrap/[theme]'>): Promise<Metadata> {
  const wrap = getWrap((await params).theme)
  return wrap ? { title: wrap.title } : {}
}

export default async function WrapPage({ params }: PageProps<'/wrap/[theme]'>) {
  const wrap = getWrap((await params).theme)
  if (!wrap) notFound()

  // For « Wrap suivant » (#8): every written wrap, in catalogue order.
  const written = catalogue
    .filter((entry) => entry.wrap)
    .map((entry) => ({ id: entry.theme.id, name: entry.theme.name }))
  return <Player wrap={wrap} written={written} />
}
