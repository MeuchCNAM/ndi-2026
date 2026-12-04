/*
 * The Énergie projects to follow (2026 → 2046): real, under way, each with
 * dated milestones (some passed, some to come) for « Nouvelle étape ».
 * Ids are stored by Mon musée: never rename one once it has shipped.
 */
import type { Project } from '../types'

import { img } from './images'
import { s } from './sources'

export const mission300: Project = {
  id: 'energie-mission-300',
  theme: 'energie',
  name: 'Mission 300 : l’électricité pour 300 millions d’Africains',
  who: 'La Banque mondiale, la Banque africaine de développement et les pays africains',
  where: 'L’Afrique subsaharienne',
  summary:
    'Raccorder 300 millions de personnes à l’électricité d’ici 2030, par le réseau ou par des mini-réseaux solaires.',
  milestones: [
    {
      id: 'energie-mission-300-dar-es-salaam',
      date: '2025-01-28',
      label: 'Sommet de Dar es Salaam : 12 pays présentent leur plan national',
      sources: [s.wbMission300Summit],
    },
    {
      id: 'energie-mission-300-50-millions',
      date: '2026-06-16',
      label: '50 millions de personnes raccordées, dans 40 pays',
      sources: [s.wbMission300Progress],
    },
    {
      id: 'energie-mission-300-echeance',
      date: '2030-12-31',
      label: 'Échéance : 300 millions de personnes raccordées',
      sources: [s.wbMission300],
    },
  ],
  sources: [s.wbMission300, s.wbMission300Progress],
  link: {
    label: 'Site officiel',
    url: 'https://www.worldbank.org/en/programs/energizing-africa/overview',
  },
}

export const tripleRenewables: Project = {
  id: 'energie-tripler-renouvelables',
  theme: 'energie',
  name: 'Tripler les renouvelables d’ici 2030',
  who: 'Les pays signataires de l’accord de la COP28',
  where: 'Le monde entier',
  summary:
    'Passer de 2022 à 2030 à trois fois plus de capacité renouvelable, et doubler le rythme des économies d’énergie.',
  milestones: [
    {
      id: 'energie-tripler-renouvelables-cop28',
      date: '2023-12-13',
      label: 'Engagement pris à la COP28, à Dubaï',
      sources: [s.unNewsCop28],
    },
    {
      id: 'energie-tripler-renouvelables-echeance',
      date: '2030-12-31',
      label: 'Échéance : 11 000 GW de capacité renouvelable',
      sources: [s.emberTripling2025],
    },
  ],
  sources: [s.unNewsCop28, s.ieaTripling2025, s.emberTripling2025],
  link: {
    label: 'Suivi de l’AIE',
    url: 'https://www.iea.org/reports/cop28-tripling-renewable-capacity-pledge-2025-update',
  },
}

export const iter: Project = {
  id: 'energie-iter',
  theme: 'energie',
  name: 'ITER, le réacteur de fusion',
  who: 'Sept partenaires, dont la Chine, l’Union européenne, l’Inde et les États-Unis',
  where: 'Saint-Paul-lez-Durance, en Provence',
  summary:
    'Prouver qu’on peut produire de l’énergie par la fusion des atomes, comme le Soleil. Un chantier de recherche, en retard sur son calendrier.',
  milestones: [
    {
      id: 'energie-iter-accord',
      date: '2006-11-21',
      label: 'Accord ITER signé à l’Élysée par sept partenaires',
      sources: [s.iterAgreement],
    },
    {
      id: 'energie-iter-calendrier',
      date: '2024-07-03',
      label: 'Nouveau calendrier présenté',
      sources: [s.iterBaseline2024],
    },
    {
      id: 'energie-iter-recherche',
      date: '2034-12-31',
      label: 'Début des expériences scientifiques',
      sources: [s.iterBaseline2024],
    },
    {
      id: 'energie-iter-deuterium-tritium',
      date: '2039-12-31',
      label: 'Premières fusions deutérium-tritium',
      sources: [s.iterBaseline2024],
    },
  ],
  sources: [s.iterAgreement, s.iterBaseline2024],
  image: img.iter,
  link: { label: 'Site officiel', url: 'https://www.iter.org' },
}
