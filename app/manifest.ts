// « Ajouter à l’écran d’accueil » (#20): installed, the app opens full screen
// like a mobile app. The PNGs are renders of app/icon.svg; redo them with it.
import type { MetadataRoute } from 'next'

/** The ground colour (D-015), as in the layout's `themeColor`. */
const GROUND = '#f7f3ff'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Munch. Le musée vivant des réussites, 2006\u00a0→\u00a02046',
    short_name: 'Munch',
    description: 'Contre l’éco-anxiété, pas des bonnes nouvelles : des preuves que ça marche.',
    lang: 'fr',
    start_url: '/',
    display: 'standalone',
    background_color: GROUND,
    theme_color: GROUND,
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
