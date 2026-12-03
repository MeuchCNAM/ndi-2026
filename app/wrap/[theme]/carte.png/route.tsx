// /wrap/<theme>/carte.png: the ending card as a PNG to share in a story
// (#41, #8). One image per written wrap, prerendered at build: it depends on
// the content only, never on the day or the visitor, so it reads no clock and
// no request data. With Cache Components a GET handler that reads files is
// rendered at request time unless that work is cached: it sits in a
// `'use cache'` helper (`cacheLife('max')`: the content ships with the app).
// Fonts: static TTF instances of the app's own (Satori takes no variable
// fonts or woff2), Fraunces black at full softness and Geist semibold, both
// SIL OFL, in fonts/.
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { cacheLife } from 'next/cache'
import { ImageResponse } from 'next/og'

import { catalogue, getWrap, themes } from '@/content'

import { cardContent, recapOf } from '../_components/card-content'
import { CardImage } from './card-image'
import { loadTokens } from './tokens'

const FONTS = join(process.cwd(), 'app/wrap/[theme]/carte.png/fonts')

export function generateStaticParams() {
  return catalogue.filter((entry) => entry.wrap).map((entry) => ({ theme: entry.theme.id }))
}

/** The PNG's bytes, or null for a theme without a written wrap. */
async function renderCard(themeId: string): Promise<Uint8Array | null> {
  'use cache'
  cacheLife('max')
  const wrap = getWrap(themeId)
  const recap = wrap && recapOf(wrap)
  const name = themes.find((theme) => theme.id === wrap?.theme)?.name
  if (!wrap || !recap || !name) return null

  const [color, fraunces, geist] = await Promise.all([
    loadTokens(),
    readFile(join(FONTS, 'fraunces-black-soft.ttf')),
    readFile(join(FONTS, 'geist-semibold.ttf')),
  ])
  const image = new ImageResponse(
    <CardImage
      card={cardContent(wrap, recap, name)}
      color={color}
      themeToken={`theme-${wrap.theme}`}
    />,
    {
      width: 1080,
      height: 1920,
      fonts: [
        { name: 'Fraunces', data: fraunces, weight: 900, style: 'normal' },
        { name: 'Geist', data: geist, weight: 600, style: 'normal' },
      ],
    },
  )
  return new Uint8Array(await image.arrayBuffer())
}

export async function GET(_request: Request, { params }: RouteContext<'/wrap/[theme]/carte.png'>) {
  const png = await renderCard((await params).theme)
  if (!png) return new Response('Pas de carte pour ce thème.', { status: 404 })
  return new Response(new Blob([new Uint8Array(png)], { type: 'image/png' }))
}
