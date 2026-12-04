// The ending card as an image (#41): 1080×1920, a story's size, drawn by
// Satori (next/og) from inline styles: flexbox only, no classes. Colours are
// the app's tokens, read from globals.css by name (tokens.ts). The same
// content as the slide's card (card-content.ts), laid out for a story.
import type { CardContent } from '../_components/card-content'

type CardImageProps = { card: CardContent; color: (token: string) => string; themeToken: string }

export function CardImage({ card, color, themeToken }: CardImageProps) {
  const ink = color('ink')
  const onInk = color('on-ink')
  const pop = color('pop')
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        // Instagram's header covers about the top 250px of a story, its reply
        // bar the bottom 200px.
        padding: '280px 80px 220px',
        background: color(themeToken),
        color: ink,
        fontFamily: 'Geist',
        position: 'relative',
      }}
    >
      {/* Cute-alism: two round shapes cut by the edges. */}
      <div style={circle(560, color('lilac'), { top: -180, right: -200 })} />
      <div style={circle(420, color('pink'), { bottom: -160, right: -140 })} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 44 }}>
        <div style={{ width: 28, height: 28, borderRadius: 999, background: ink }} />
        {card.label}
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          marginTop: 48,
          padding: '64px 64px 72px',
          borderRadius: 64,
          background: ink,
          color: onInk,
          transform: 'rotate(-2deg)',
        }}
      >
        <div style={{ fontFamily: 'Fraunces', fontSize: 150, lineHeight: 1, color: pop }}>
          {card.name}
        </div>
        <div style={{ fontSize: 40, marginTop: 16 }}>2006 → 2046</div>
        {card.figures.map((figure) => (
          <div
            key={figure.value}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 36,
              marginTop: 40,
              paddingTop: 40,
              borderTop: `4px dashed ${onInk}`,
            }}
          >
            <div style={{ fontFamily: 'Fraunces', fontSize: 104, lineHeight: 1, color: pop }}>
              {figure.value}
            </div>
            <div style={{ flex: 1, fontSize: 40, lineHeight: 1.25, textWrap: 'balance' }}>
              {figure.label}
            </div>
          </div>
        ))}
        {card.remains ? (
          <div
            style={{
              marginTop: 40,
              paddingTop: 40,
              borderTop: `4px dashed ${onInk}`,
              fontSize: 32,
              lineHeight: 1.35,
            }}
          >
            {card.remains}
          </div>
        ) : null}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: -36 }}>
        <div
          style={{
            fontFamily: 'Fraunces',
            fontSize: 112,
            lineHeight: 1,
            padding: '28px 56px 36px',
            borderRadius: 999,
            border: `6px solid ${ink}`,
            background: pop,
            transform: 'rotate(-6deg)',
          }}
        >
          Munch
        </div>
      </div>

      <div style={{ marginTop: 40, fontSize: 36 }}>
        {'Le musée vivant des réussites, 2006\u00a0→\u00a02046'}
      </div>
    </div>
  )
}

function circle(size: number, background: string, at: Record<string, number>) {
  return {
    position: 'absolute',
    width: size,
    height: size,
    borderRadius: 999,
    background,
    ...at,
  } as const
}
