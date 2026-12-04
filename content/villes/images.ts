/*
 * The Villes photographs (D-017): real photographs of the real subject, each
 * licence checked on the file's own Wikimedia Commons page, credited as that
 * page names the author. Files in public/img/villes/: 1200px on the long side,
 * WebP, under 200 KB.
 */
import type { Image } from '../types'

export const img = {
  metrocable: {
    src: '/img/villes/metrocable-ligne-j-medellin.webp',
    alt: 'Les cabines de la ligne J du Metrocable passent au-dessus des maisons de brique de Medellín, près de la station San Javier.',
    credit: 'Bernard Gagnon',
    licence: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:L%C3%ADnea_J_(Medell%C3%ADn_Metrocable).jpg',
  },
  ulezSign: {
    src: '/img/villes/panneau-ulez-londres.webp',
    alt: 'À Londres, un panneau vert « Ultra low emission ULEZ zone, at all times » sous celui du péage urbain.',
    credit: 'citytransportinfo',
    licence: 'CC0 1.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:ULEZ-CCZ-Sign-P1550993_(46947595764).jpg',
  },
} satisfies Record<string, Image>
