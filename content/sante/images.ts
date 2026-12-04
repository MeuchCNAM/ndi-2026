/*
 * The Santé photographs (D-017): real photographs of the real work, each
 * licence checked on the file's own Wikimedia Commons page, credited as that
 * page names the author. People are shown at work or at ease, never in
 * distress. Files in public/img/sante/: 1200px on the long side, WebP, under
 * 200 KB.
 */
import type { Image } from '../types'

export const img = {
  polioIndia: {
    src: '/img/sante/vaccination-polio-inde.webp',
    alt: 'En Inde, une volontaire donne des gouttes de vaccin contre la polio à un petit garçon.',
    credit: 'Centers for Disease Control and Prevention',
    licence: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vaccination-polio-india.jpg',
    // The child is on the right: a tall crop keeps him.
    focus: 'right',
  },
  guineaWormFilters: {
    src: '/img/sante/filtres-ver-de-guinee-tchad.webp',
    alt: 'Au Tchad, des enfants tiennent les pailles qui filtrent l’eau qu’ils boivent, contre le ver de Guinée.',
    credit: 'CDC Global',
    licence: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Preventing_Guinea_worm_disease_in_Chad_(34173755220).jpg',
  },
  polioPakistan: {
    src: '/img/sante/vaccination-polio-pakistan.webp',
    alt: 'Au Pakistan, au bord d’un canal, une épidémiologiste vérifie que des enfants nomades ont reçu le vaccin contre la polio.',
    credit: 'CDC Global',
    licence: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Ensuring_Polio_Vaccination_-_Pakistan_(16433406444).jpg',
  },
} satisfies Record<string, Image>
