/*
 * The Nature photographs (D-017): real, wild animals of the species the wrap
 * talks about, each licence checked on the file's own Wikimedia Commons page,
 * credited as that page names the author. Files in public/img/nature/: 1200px
 * on the long side, WebP, under 200 KB.
 */
import type { Image } from '../types'

export const img = {
  mountainGorilla: {
    src: '/img/nature/gorille-montagne-bwindi.webp',
    alt: 'Un gorille de montagne entre les fougères et les feuilles de la forêt de Bwindi, en Ouganda.',
    credit: 'Diego Delso',
    licence: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Gorila_de_monta%C3%B1a_(Gorilla_beringei_beringei),_parque_nacional_de_la_Selva_Impenetrable_de_Bwindi,_Uganda,_2024-02-02,_DD_14.jpg',
  },
  iberianLynx: {
    src: '/img/nature/lynx-pardelle-almuradiel.webp',
    alt: 'Une femelle lynx pardelle sauvage marche droit vers l’objectif, à Almuradiel, en Espagne.',
    credit: 'Diego Delso',
    licence: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Lince_ib%C3%A9rico_(Lynx_pardinus),_Almuradiel,_Ciudad_Real,_Espa%C3%B1a,_2021-12-19,_DD_02.jpg',
  },
} satisfies Record<string, Image>
