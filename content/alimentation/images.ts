/*
 * The Alimentation photographs (D-017): real photographs of the real subject,
 * each licence checked on the file's own Wikimedia Commons page, credited as
 * that page names the author. People are shown at work or at ease, never in
 * distress. Files in public/img/alimentation/: 1200px on the long side, WebP,
 * under 200 KB.
 */
import type { Image } from '../types'

export const img = {
  maizeFarmer: {
    src: '/img/alimentation/cultivateur-mais-ghana.webp',
    alt: 'Dans le nord du Ghana, un jeune cultivateur près d’une grande bassine remplie d’épis de maïs.',
    credit: 'USAID in Africa',
    licence: 'Domaine public',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Maize_Farmer_in_Ghana_(8202282261).jpg',
    focus: 'left',
  },
  schoolLunch: {
    src: '/img/alimentation/cantine-ecole-estrutural.webp',
    alt: 'À Brasília, une écolière sourit et montre ses biceps devant son assiette de riz, de viande et de légumes, à la cantine.',
    credit: 'Ministério do Desenvolvimento Social',
    licence: 'CC BY-SA 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Merenda_escolar_(15643514673).jpg',
    focus: 'left',
  },
  familyFarmBananas: {
    src: '/img/alimentation/bananes-agriculture-familiale.webp',
    alt: 'Des régimes de bananes venus de fermes familiales, livrés aux écoles publiques de Brasília.',
    credit: 'Agência Brasília',
    licence: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Agricultura_familiar_fornece_alimentos_a_669_escolas_da_rede_p%C3%BAblica_do_DF_(52419247104).jpg',
  },
} satisfies Record<string, Image>
