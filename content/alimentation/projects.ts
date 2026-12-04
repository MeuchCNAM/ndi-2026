/*
 * The Alimentation projects to follow (2026 → 2046): real, under way, each
 * with dated milestones (some passed, some to come) for « Nouvelle étape ».
 * Ids are stored by Mon musée: never rename one once it has shipped.
 */
import type { Project } from '../types'

import { s } from './sources'

export const globalAlliance: Project = {
  id: 'alimentation-alliance-faim',
  theme: 'alimentation',
  name: 'L’Alliance mondiale contre la faim et la pauvreté',
  who: 'Des États, des agences de l’ONU, des banques et des fondations, réunis par le G20',
  where: 'Le monde entier',
  summary:
    'D’ici 2030 : des aides en argent pour 500 millions de personnes, un repas à l’école pour 150 millions d’enfants.',
  milestones: [
    {
      id: 'alimentation-alliance-faim-lancement',
      date: '2024-11-18',
      label: 'Lancement au sommet du G20 de Rio',
      sources: [s.faoGlobalAlliance2024],
    },
    {
      id: 'alimentation-alliance-faim-deux-ans',
      date: '2026-11-18',
      label: 'Deux ans : un rapport d’étape, à Rome',
      sources: [s.globalAllianceSite],
    },
    {
      id: 'alimentation-alliance-faim-echeance',
      date: '2030-12-31',
      label: 'Échéance : la faim zéro et la fin de l’extrême pauvreté',
      sources: [s.globalAllianceSite],
    },
  ],
  sources: [s.faoGlobalAlliance2024, s.globalAllianceSite],
  link: { label: 'Site officiel', url: 'https://globalallianceagainsthungerandpoverty.org/' },
}

export const schoolMeals: Project = {
  id: 'alimentation-repas-ecole',
  theme: 'alimentation',
  name: 'Un repas à l’école pour chaque enfant',
  who: 'La Coalition pour les repas scolaires, lancée par la France et la Finlande',
  where: 'Plus de 100 pays',
  summary: 'Que chaque enfant reçoive un repas sain à l’école, tous les jours, d’ici 2030.',
  milestones: [
    {
      id: 'alimentation-repas-ecole-coalition',
      date: '2021-11-16',
      label: 'Les agences de l’ONU soutiennent la Coalition',
      sources: [s.whoSchoolMeals2021],
    },
    {
      id: 'alimentation-repas-ecole-466-millions',
      date: '2025-09-10',
      label: '466 millions d’enfants nourris à l’école',
      sources: [s.wfpSchoolFeeding2025],
    },
    {
      id: 'alimentation-repas-ecole-echeance',
      date: '2030-12-31',
      label: 'Échéance : un repas sain pour chaque enfant',
      sources: [s.wfpSchoolFeeding2025],
    },
  ],
  sources: [s.whoSchoolMeals2021, s.wfpSchoolFeeding2025],
  link: { label: 'Site officiel', url: 'https://schoolmealscoalition.org/' },
}

export const antiWasteFrance: Project = {
  id: 'alimentation-anti-gaspi-france',
  theme: 'alimentation',
  name: 'La France divise son gaspillage par deux',
  who: 'L’État, les commerces, les cantines et les restaurants',
  where: 'La France',
  summary: '50 % de gaspillage alimentaire en moins qu’en 2015, dans toute la chaîne.',
  milestones: [
    {
      id: 'alimentation-anti-gaspi-france-loi-garot',
      date: '2016-02-11',
      label: 'Les invendus encore bons ne se jettent plus',
      sources: [s.loiGarot2016],
    },
    {
      id: 'alimentation-anti-gaspi-france-loi-agec',
      date: '2020-02-10',
      label: 'La loi fixe l’objectif de 50 %',
      sources: [s.loiAgec2020],
    },
    {
      id: 'alimentation-anti-gaspi-france-2025',
      date: '2025-12-31',
      label: 'Échéance : moitié moins dans les magasins et les cantines',
      sources: [s.loiAgec2020],
    },
    {
      id: 'alimentation-anti-gaspi-france-2030',
      date: '2030-12-31',
      label: 'Échéance : moitié moins chez soi, aux champs, à l’usine et au restaurant',
      sources: [s.loiAgec2020],
    },
  ],
  sources: [s.loiGarot2016, s.loiAgec2020],
  link: { label: 'Site officiel', url: 'https://agriculture.gouv.fr/gaspillage-alimentaire' },
}
