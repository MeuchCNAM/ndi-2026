/*
 * The Climat photographs (D-017): real photographs of the real subject, each
 * licence checked on the file's own Wikimedia Commons page, credited as that
 * page names the author. Files in public/img/climat/: 1200px on the long side,
 * WebP, under 200 KB.
 */
import type { Image } from '../types'

export const img = {
  parisAdoption: {
    src: '/img/climat/adoption-accord-de-paris-cop21.webp',
    alt: 'Au Bourget, le 12 décembre 2015, les responsables de la COP21 lèvent les bras ensemble à l’adoption de l’Accord de Paris.',
    credit: 'Arnaud Bouissou, MEDDE / SG COP21',
    licence: 'CC0 1.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:S%C3%A9ance_pleini%C3%A8re_de_la_COP21_pour_l%E2%80%99adoption_de_l%E2%80%99accord_de_Paris_2015.jpg',
  },
  ratcliffe: {
    src: '/img/climat/centrale-ratcliffe-on-soar.webp',
    alt: 'Les tours de refroidissement de la centrale à charbon de Ratcliffe-on-Soar, au loin derrière des champs, en 2019.',
    credit: 'Malcolm Neal',
    licence: 'CC BY-SA 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Ratcliffe_on_Soar_Power_Station_-_geograph.org.uk_-_6338582.jpg',
  },
  cycloneShelter: {
    src: '/img/climat/abri-cyclonique-patuakhali.webp',
    alt: 'Un abri anticyclonique en béton sur pilotis, qui sert aussi d’école, à Patuakhali, au Bangladesh. Des élèves regardent depuis la coursive.',
    credit: 'Helena Wright',
    licence: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cyclone_Shelter_(15265520285).jpg',
  },
} satisfies Record<string, Image>
