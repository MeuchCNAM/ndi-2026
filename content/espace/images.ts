/*
 * The Espace photographs (D-017): real photographs of the real subject, each
 * licence checked on the file's own Wikimedia Commons page, credited as that
 * page names the author. Files in public/img/espace/: 1200px on the long side
 * at most, WebP, under 200 KB.
 */
import type { Image } from '../types'

export const img = {
  falconStage: {
    src: '/img/espace/falcon-9-premier-etage-lz1.webp',
    alt: 'Le premier étage d’une fusée Falcon 9, debout sur son aire d’atterrissage de Cap Canaveral, au lever du jour, à côté d’une grue.',
    credit: 'SpaceX',
    licence: 'CC0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Falcon_9_first_stage_at_LZ-1_(23827554109).jpg',
  },
  dimorphos: {
    src: '/img/espace/dimorphos-dart.webp',
    alt: 'L’astéroïde Dimorphos, un amas gris de rochers, photographié par la sonde DART onze secondes avant l’impact.',
    credit: 'NASA / Johns Hopkins APL',
    licence: 'Domaine public',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Last_image_showing_all_of_Dimorphos_by_DART.png',
  },
  earthset: {
    src: '/img/espace/coucher-de-terre-artemis-ii.webp',
    alt: 'Depuis la capsule Orion, un croissant de Terre bleue se couche derrière l’horizon gris de la Lune.',
    credit: 'NASA',
    licence: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Earthset_(art002e009288).jpg',
  },
} satisfies Record<string, Image>
