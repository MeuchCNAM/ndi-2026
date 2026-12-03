/*
 * The Océans projects to follow (2026 → 2046): real, under way, each with
 * dated milestones (some passed, some to come) for « Nouvelle étape ».
 * Ids are stored by Mon musée: never rename one once it has shipped.
 */
import type { Project } from '../types'

import { s } from './sources'

export const highSeasTreaty: Project = {
  id: 'traite-haute-mer',
  theme: 'oceans',
  name: 'Le traité sur la haute mer',
  who: 'Les États parties à l’accord BBNJ, sous l’égide de l’ONU',
  where: 'La haute mer, hors de toute juridiction nationale',
  summary:
    'Créer les premières aires marines protégées en haute mer et partager les bénéfices des ressources génétiques marines.',
  milestones: [
    {
      id: 'traite-haute-mer-adoption',
      date: '2023-06-19',
      label: 'Adopté par consensus à l’ONU',
      sources: [s.unBbnjHistory],
    },
    {
      id: 'traite-haute-mer-vigueur',
      date: '2026-01-17',
      label: 'Entrée en vigueur',
      sources: [s.unBbnj, s.euBbnj2026],
    },
    {
      id: 'traite-haute-mer-cop1',
      date: '2027-01-11',
      label: 'Première Conférence des Parties, à New York',
      sources: [s.unBbnj],
    },
  ],
  sources: [s.unBbnj, s.euBbnj2026],
  link: { label: 'Site officiel', url: 'https://www.un.org/bbnjagreement/en' },
}

export const thirtyByThirty: Project = {
  id: 'trente-pour-cent-ocean',
  theme: 'oceans',
  name: '30 % de l’océan protégé d’ici 2030',
  who: 'Les pays du Cadre mondial de la biodiversité de Kunming-Montréal',
  where: 'Les mers et les côtes du monde entier',
  summary:
    'Tripler la surface protégée en mer, et faire en sorte que ces aires soient vraiment gérées.',
  milestones: [
    {
      id: 'trente-pour-cent-ocean-adoption',
      date: '2022-12-19',
      label: 'Objectif adopté à la COP15, à Montréal',
      sources: [s.cbdDecision15_4],
    },
    {
      id: 'trente-pour-cent-ocean-dix',
      date: '2026-04-01',
      label: 'Cap des 10 % d’océan protégé franchi',
      sources: [s.iucnOcean10],
    },
    {
      id: 'trente-pour-cent-ocean-echeance',
      date: '2030-12-31',
      label: 'Échéance : 30 % des mers et des côtes protégées',
      sources: [s.cbdTarget3],
    },
  ],
  sources: [s.cbdTarget3, s.iucnPpr2024],
  link: { label: 'Site officiel', url: 'https://www.cbd.int/gbf/targets/3' },
}

export const fishingSubsidies: Project = {
  id: 'subventions-peche-omc',
  theme: 'oceans',
  name: 'La fin des subventions à la surpêche',
  who: 'Les membres de l’Organisation mondiale du commerce',
  where: 'Toutes les flottes de pêche du monde',
  summary:
    'Après la pêche illégale, s’attaquer aux aides publiques qui entretiennent la surcapacité et la surpêche.',
  milestones: [
    {
      id: 'subventions-peche-omc-adoption',
      date: '2022-06-17',
      label: 'Accord adopté à la 12e conférence ministérielle de l’OMC',
      sources: [s.wtoFishTopic],
    },
    {
      id: 'subventions-peche-omc-vigueur',
      date: '2025-09-15',
      label: 'Entrée en vigueur',
      sources: [s.wtoFish2025],
    },
    {
      id: 'subventions-peche-omc-comite',
      date: '2026-05-01',
      label: 'Premier comité de suivi de l’accord',
      sources: [s.wtoMc14],
    },
    {
      // Article 12: four years after entry into force (15 September 2025).
      id: 'subventions-peche-omc-butoir',
      date: '2029-09-15',
      label: 'Date butoir : sans règles contre la surpêche, l’accord peut s’éteindre',
      sources: [s.nzFsaAnalysis, s.wtoFish2025],
    },
  ],
  sources: [s.wtoFish2025, s.wtoMc14],
  link: {
    label: 'Site officiel',
    url: 'https://www.wto.org/english/tratop_e/rulesneg_e/fish_e/fish_e.htm',
  },
}
