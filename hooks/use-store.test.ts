import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

import { useStore } from './use-store'

// What the server sends: the defaults, never something read from storage,
// so the hydration render (which uses the same server snapshot) matches.
function Probe() {
  const { state, ready, streak } = useStore()
  return createElement('p', null, JSON.stringify({ state, ready, streak }))
}

describe('useStore on the server', () => {
  it('renders the empty state, not ready, with no streak', () => {
    const html = renderToString(createElement(Probe))
    const json = html.replace(/^<p>|<\/p>$/g, '').replaceAll('&quot;', '"')
    expect(JSON.parse(json)).toEqual({
      state: { themes: [], followed: [], visits: [], seenMilestones: [] },
      ready: false,
      streak: 0,
    })
  })
})
