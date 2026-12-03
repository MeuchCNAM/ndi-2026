/*
 * The Océans photographs (D-017): real photographs of the real subject, each
 * licence checked on the file's own Wikimedia Commons page, credited as that
 * page names the author. Files in public/img/oceans/: 1200px on the long side,
 * WebP, under 200 KB.
 */
import type { Image } from '../types'

export const img = {
  monkSeal: {
    src: '/img/oceans/phoque-moine-papahanaumokuakea.webp',
    alt: 'Un phoque moine d’Hawaï allongé sur une plage de sable de Papahānaumokuākea.',
    credit: 'Megan Nagel / U.S. Fish and Wildlife Service',
    licence: 'Domaine public',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:PMNM_-_Hawaiian_Monk_Seal_(33268604736).jpg',
  },
  blueHole: {
    src: '/img/oceans/grand-trou-bleu-belize.webp',
    alt: 'Vu d’avion, le Grand Trou Bleu : un cercle bleu sombre au milieu du récif turquoise du Belize.',
    credit: 'The TerraMar Project',
    licence: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Belize_Blue_Hole.jpg',
  },
  greenTurtle: {
    src: '/img/oceans/tortue-verte-kona.webp',
    alt: 'Une tortue verte nage au-dessus d’un récif de corail, au large de Kona, à Hawaï.',
    credit: 'Brocken Inaglory',
    licence: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Green_turtle_swimming_over_coral_reefs_in_Kona.jpg',
    // Its head is on the left: a tall crop keeps it.
    focus: 'left',
  },
} satisfies Record<string, Image>
