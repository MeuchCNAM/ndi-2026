/*
 * The Énergie photographs (D-017): real photographs of the real places, each
 * licence checked on the file's own Wikimedia Commons page, credited as that
 * page names the author. Files in public/img/energie/: 1200px on the long
 * side, WebP, under 200 KB.
 */
import type { Image } from '../types'

export const img = {
  ratcliffe: {
    src: '/img/energie/centrale-charbon-ratcliffe-on-soar.webp',
    alt: 'La centrale au charbon de Ratcliffe-on-Soar en 2007 : tours de refroidissement fumantes, tas de charbon et un train de wagons de charbon au premier plan.',
    credit: 'MaltaGC',
    licence: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Ratcliffe-on-Soar_Power_Station_with_coal_train,_26th_March_2007.jpg',
  },
  noor: {
    src: '/img/energie/centrale-solaire-noor-ouarzazate.webp',
    alt: 'Les miroirs des centrales solaires Noor 1 et 2, à perte de vue dans le désert près de Ouarzazate, au Maroc.',
    credit: 'Richard Allaway',
    licence: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Noor_1_and_2_-_Ouarzazate_Solar_Power_Station_(48962353822).jpg',
  },
  iter: {
    src: '/img/energie/chantier-iter-cadarache.webp',
    alt: 'Le chantier d’ITER à Cadarache vu par un drone : le bâtiment circulaire du tokamak entouré de grues.',
    credit: 'Oak Ridge National Laboratory',
    licence: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Iter_aerial_2017_Halfway_to_first_plasma_(45588568915).jpg',
    // The tokamak pit is left of centre: a tall crop keeps it.
    focus: 'left',
  },
} satisfies Record<string, Image>
