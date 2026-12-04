/*
 * The Nature projects to follow (2026 → 2046): real restoration programmes on
 * land, under way, each with dated milestones (some passed, some to come) for
 * « Nouvelle étape ». Ids carry the `nature-` prefix so no other wrap can
 * collide with them, and are stored by Mon musée: never rename one once shipped.
 */
import type { Project } from '../types'

import { s } from './sources'

export const euRestoration: Project = {
  id: 'nature-restauration-ue',
  theme: 'nature',
  name: 'La loi européenne de restauration de la nature',
  who: 'Les 27 pays de l’UE',
  where: 'Toute l’Union européenne',
  summary:
    'Restaurer au moins 20 % des terres et des mers de l’UE d’ici 2030, puis tous les écosystèmes qui en ont besoin d’ici 2050.',
  milestones: [
    {
      id: 'nature-restauration-ue-proposition',
      date: '2022-06-22',
      label: 'Proposée par la Commission européenne',
      sources: [s.ecNatureRestoration],
    },
    {
      id: 'nature-restauration-ue-vigueur',
      date: '2024-08-18',
      label: 'Entrée en vigueur',
      sources: [s.ecNatureRestoration],
    },
    {
      id: 'nature-restauration-ue-plans',
      date: '2026-09-01',
      label: 'Plans nationaux remis à Bruxelles',
      sources: [s.ecNationalPlans2026],
    },
    {
      id: 'nature-restauration-ue-2030',
      date: '2030-12-31',
      label: 'Des mesures sur 20 % des terres et des mers',
      sources: [s.ecNatureRestoration],
    },
    {
      id: 'nature-restauration-ue-2050',
      date: '2050-12-31',
      label: 'Tous les milieux abîmés restaurés',
      sources: [s.ecNatureRestoration],
    },
  ],
  sources: [s.ecNatureRestoration, s.ecNationalPlans2026],
  link: {
    label: 'Site officiel',
    url: 'https://environment.ec.europa.eu/topics/nature-and-biodiversity/nature-restoration-regulation_en',
  },
}

export const bonnChallenge: Project = {
  id: 'nature-defi-de-bonn',
  theme: 'nature',
  name: 'Le Défi de Bonn',
  who: 'L’Allemagne et l’UICN, avec 75 pays engagés',
  where: 'Les forêts et les terres dégradées du monde entier',
  summary:
    'Remettre en restauration 350 millions d’hectares de terres dégradées et déboisées d’ici 2030.',
  milestones: [
    {
      id: 'nature-defi-de-bonn-lancement',
      date: '2011-09-02',
      label: 'Lancé à Bonn : 150 millions d’hectares visés pour 2020',
      sources: [s.iucnBonn2011],
    },
    {
      id: 'nature-defi-de-bonn-150',
      date: '2017-05-10',
      label: 'Cap des 150 millions d’hectares d’engagements franchi',
      sources: [s.iucnBonn2017],
    },
    {
      id: 'nature-defi-de-bonn-2030',
      date: '2030-12-31',
      label: '350 millions d’hectares en restauration',
      sources: [s.bonnChallenge],
    },
  ],
  sources: [s.bonnChallenge, s.iucnBonn2017],
  link: { label: 'Site officiel', url: 'https://www.bonnchallenge.org/' },
}

export const greatGreenWall: Project = {
  id: 'nature-grande-muraille-verte',
  theme: 'nature',
  name: 'La Grande Muraille verte',
  who: 'L’Union africaine et 22 pays africains',
  where: '8 000 km à travers l’Afrique',
  summary:
    'Restaurer 100 millions d’hectares de terres dégradées et créer 10 millions d’emplois verts d’ici 2030.',
  milestones: [
    {
      id: 'nature-grande-muraille-verte-accelerateur',
      date: '2021-01-11',
      label: 'Lancement de l’Accélérateur : 14,3 milliards de dollars promis',
      sources: [s.unccdGgwAccelerator],
    },
    {
      id: 'nature-grande-muraille-verte-2030',
      date: '2030-12-31',
      label: '100 millions d’hectares restaurés',
      sources: [s.unccdGgw],
    },
  ],
  sources: [s.unccdGgw, s.unccdGgwAccelerator],
  link: { label: 'Site officiel', url: 'https://www.unccd.int/our-work/ggwi' },
}
