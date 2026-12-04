/*
 * The Climat projects to follow (2026 → 2046): real, under way, each with
 * dated milestones (some passed, some to come) for « Nouvelle étape ».
 * Ids are stored by Mon musée: never rename one once it has shipped.
 */
import type { Project } from '../types'

import { s } from './sources'

export const earlyWarnings: Project = {
  id: 'climat-alertes-pour-tous',
  theme: 'climat',
  name: 'Des alertes précoces pour toute la planète',
  who: 'L’ONU, portée par l’Organisation météorologique mondiale',
  where: 'Le monde entier',
  summary:
    'Prévenir chaque habitant de la Terre avant une tempête, une crue ou une canicule, pour qu’il ait le temps de se mettre à l’abri.',
  milestones: [
    {
      id: 'climat-alertes-pour-tous-annonce',
      date: '2022-03-23',
      label: 'Annoncé par le secrétaire général de l’ONU',
      sources: [s.unNewsEw2022],
    },
    {
      id: 'climat-alertes-pour-tous-plan',
      date: '2022-11-07',
      label: 'Plan d’action présenté à la COP27',
      sources: [s.wmoEwPlan2022],
    },
    {
      id: 'climat-alertes-pour-tous-119-pays',
      date: '2025-11-12',
      label: '119 pays équipés d’alertes multirisques',
      sources: [s.wmoMhews2025],
    },
    {
      id: 'climat-alertes-pour-tous-echeance',
      date: '2027-12-31',
      label: 'Échéance : tout le monde protégé par une alerte',
      sources: [s.wmoEw4All],
    },
  ],
  sources: [s.wmoEw4All, s.wmoMhews2025],
  link: {
    label: 'Site officiel',
    url: 'https://wmo.int/activities/early-warnings-all/wmo-and-early-warnings-all-initiative',
  },
}

// Kigali's steps start on 1 January of the year (« commencing on 1 January »);
// percentages are cuts from each group's baseline (Article 2J, Article 5).
export const kigali: Project = {
  id: 'climat-kigali-hfc',
  theme: 'climat',
  name: 'La sortie des HFC',
  who: 'Les parties au Protocole de Montréal',
  where: 'Le monde entier',
  summary:
    'Réduire pas à pas les HFC, des gaz qui réchauffent le climat, comme le Protocole de Montréal l’a fait pour la couche d’ozone.',
  milestones: [
    {
      id: 'climat-kigali-hfc-vigueur',
      date: '2019-01-01',
      label: 'Entrée en vigueur, premier palier des pays développés (−10 %)',
      sources: [s.ozoneKigali],
    },
    {
      id: 'climat-kigali-hfc-gel',
      date: '2024-01-01',
      label: 'Pays en développement : les HFC gelés',
      sources: [s.ozoneKigali],
    },
    {
      id: 'climat-kigali-hfc-moins-70',
      date: '2029-01-01',
      label: 'Pays développés : −70 %',
      sources: [s.ozoneKigali],
    },
    {
      id: 'climat-kigali-hfc-moins-85',
      date: '2036-01-01',
      label: 'Pays développés : −85 %',
      sources: [s.ozoneKigali],
    },
    {
      id: 'climat-kigali-hfc-moins-80',
      date: '2045-01-01',
      label: 'Pays en développement (calendrier principal) : −80 %',
      sources: [s.ozoneKigali],
    },
  ],
  sources: [s.ozoneKigali, s.unNewsOzone2023],
  link: {
    label: 'Texte officiel',
    url: 'https://ozone.unep.org/treaties/montreal-protocol/amendments/kigali-amendment-2016-amendment-montreal-protocol-agreed',
  },
}

export const euClimateLaw: Project = {
  id: 'climat-loi-climat-ue',
  theme: 'climat',
  name: 'La loi européenne sur le climat',
  who: 'Les 27 États de l’Union européenne',
  where: 'L’Union européenne',
  summary:
    'Inscrire dans la loi la baisse des émissions de l’Union par rapport à 1990, jusqu’à la neutralité climatique en 2050.',
  milestones: [
    {
      id: 'climat-loi-climat-ue-vigueur',
      date: '2021-07-29',
      label: 'Entrée en vigueur de la loi',
      sources: [s.ecClimateLaw],
    },
    {
      id: 'climat-loi-climat-ue-2040-vigueur',
      date: '2026-04-07',
      label: 'L’objectif 2040 entre dans la loi',
      sources: [s.epClimateLaw2040],
    },
    {
      id: 'climat-loi-climat-ue-2030',
      date: '2030-12-31',
      label: 'Échéance : −55 % d’émissions nettes',
      sources: [s.ecClimateLaw],
    },
    {
      id: 'climat-loi-climat-ue-2040',
      date: '2040-12-31',
      label: 'Échéance : −90 % d’émissions nettes',
      sources: [s.ecClimateLaw, s.epClimateLaw2040],
    },
  ],
  sources: [s.ecClimateLaw, s.epClimateLaw2040],
  link: {
    label: 'Site officiel',
    url: 'https://climate.ec.europa.eu/areas-action/european-climate-law_en',
  },
}
