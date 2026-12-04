/*
 * The Santé projects to follow (2026 → 2046): real, under way, each with
 * dated milestones (some passed, some to come) for « Nouvelle étape ».
 * Ids are stored by Mon musée: never rename one once it has shipped.
 */
import type { Project } from '../types'

import { img } from './images'
import { s } from './sources'

export const polioEradication: Project = {
  id: 'sante-polio',
  theme: 'sante',
  name: 'La fin de la polio',
  who: 'L’Initiative mondiale pour l’éradication de la poliomyélite',
  where: 'Le Pakistan et l’Afghanistan',
  summary: 'Éradiquer la polio partout, sauvage et variante : plus un seul enfant paralysé.',
  milestones: [
    {
      id: 'sante-polio-afrique',
      date: '2020-08-25',
      label: 'L’Afrique certifiée libérée de la polio sauvage',
      sources: [s.whoAfricaPolio2020],
    },
    {
      id: 'sante-polio-strategie',
      date: '2024-10-17',
      label: 'Plan prolongé jusqu’en 2029',
      sources: [s.gpeiExtension2024],
    },
    {
      id: 'sante-polio-sauvage',
      date: '2027-12-31',
      label: 'Échéance : la fin du poliovirus sauvage',
      sources: [s.gpeiExtension2024],
    },
    {
      id: 'sante-polio-variant',
      date: '2029-12-31',
      label: 'Échéance : la fin du poliovirus variant de type 2',
      sources: [s.gpeiExtension2024],
    },
  ],
  sources: [s.gpeiExtension2024, s.whoAfricaPolio2020],
  image: img.polioPakistan,
  link: { label: 'Site officiel', url: 'https://polioeradication.org/' },
}

export const guineaWormEradication: Project = {
  id: 'sante-ver-de-guinee',
  theme: 'sante',
  name: 'L’éradication du ver de Guinée',
  who: 'Le Centre Carter, l’OMS et les ministères de la santé des pays touchés',
  where: 'Le Tchad, l’Éthiopie, le Soudan du Sud, l’Angola et le Mali',
  summary:
    'Faire du ver de Guinée la première maladie parasitaire éradiquée, sans vaccin ni médicament : en filtrant l’eau.',
  milestones: [
    {
      id: 'sante-ver-de-guinee-feuille-de-route',
      date: '2020-11-12',
      label: 'L’OMS vise l’éradication pour 2030',
      sources: [s.whoNtdRoadmap2020],
    },
    {
      id: 'sante-ver-de-guinee-dix-cas',
      date: '2026-01-30',
      label: 'Record : 10 cas humains dans le monde en 2025',
      sources: [s.carterGuineaWorm2026],
    },
    {
      id: 'sante-ver-de-guinee-echeance',
      date: '2030-12-31',
      label: 'Échéance : le ver de Guinée éradiqué',
      sources: [s.whoNtdTargets],
    },
  ],
  sources: [s.carterGuineaWorm2026, s.whoNtdTargets],
  link: {
    label: 'Site officiel',
    url: 'https://www.cartercenter.org/health/guinea_worm/index.html',
  },
}

export const cervicalCancerElimination: Project = {
  id: 'sante-cancer-col',
  theme: 'sante',
  name: 'Éliminer le cancer du col de l’utérus',
  who: 'Les 194 États membres de l’OMS',
  where: 'Le monde entier',
  summary: 'Le premier cancer que le monde s’engage à éliminer : vacciner, dépister, soigner.',
  milestones: [
    {
      id: 'sante-cancer-col-strategie',
      date: '2020-11-17',
      label: 'Lancement de la stratégie mondiale',
      sources: [s.whoCervical2020],
    },
    {
      id: 'sante-cancer-col-dose-unique',
      date: '2022-04-11',
      label: 'Une seule dose de vaccin suffit, conclut l’OMS',
      sources: [s.whoHpvOneDose2022],
    },
    {
      id: 'sante-cancer-col-echeance',
      date: '2030-12-31',
      label: 'Échéance : 90 % des filles vaccinées, 70 % des femmes dépistées, 90 % soignées',
      sources: [s.whoCervicalInitiative],
    },
  ],
  sources: [s.whoCervical2020, s.whoCervicalInitiative],
  link: {
    label: 'Site officiel',
    url: 'https://www.who.int/initiatives/cervical-cancer-elimination-initiative',
  },
}
