/*
 * The Espace projects to follow (2026 → 2046): real, under way, each with
 * dated milestones (some passed, some to come) for « Nouvelle étape ».
 * Ids are stored by Mon musée: never rename one once it has shipped.
 * Launch dates slip: each one is the latest the agency gives, on the last day
 * of the month or year it names (content/types.ts).
 */
import type { Project } from '../types'

import { s } from './sources'

export const co2m: Project = {
  id: 'espace-co2m',
  theme: 'espace',
  name: 'CO2M, les satellites qui comptent le CO₂',
  who: 'L’Union européenne (Copernicus) et l’Agence spatiale européenne',
  where: 'En orbite, au-dessus de toute la planète',
  summary:
    'Mesurer depuis l’espace le CO₂ et le méthane rejetés par les activités humaines, pour vérifier les promesses de l’accord de Paris.',
  milestones: [
    {
      id: 'espace-co2m-production',
      date: '2022-05-23',
      label: 'Feu vert à la fabrication du deuxième satellite',
      sources: [s.esaCo2mContract2022],
    },
    {
      id: 'espace-co2m-spectrometre',
      date: '2026-06-17',
      label: 'Le spectromètre du premier satellite réussit ses essais sous vide',
      sources: [s.esaCo2mSpectrometers2026],
    },
    {
      // « Late 2027 » on ESA's mission page; 2026 in the 2022 contract news.
      id: 'espace-co2m-lancement',
      date: '2027-12-31',
      label: 'Premier lancement, prévu fin 2027 (on l’attendait en 2026)',
      sources: [s.esaCo2mMission, s.esaCo2mContract2022],
    },
  ],
  sources: [s.esaCo2mMission, s.esaCo2mContract2022],
  link: { label: 'Fiche de la mission', url: 'https://sup.apex.esa.int/missions/co2m' },
}

export const ramses: Project = {
  id: 'espace-ramses-apophis',
  theme: 'espace',
  name: 'Ramses, au rendez-vous d’Apophis',
  who: 'L’ESA, avec l’agence japonaise JAXA',
  where: 'L’astéroïde Apophis, 375 m, qui frôlera la Terre en 2029',
  summary:
    'Accompagner un astéroïde pendant son passage près de la Terre, pour apprendre à connaître ceux qu’on devra peut-être dévier.',
  milestones: [
    {
      id: 'espace-ramses-financement',
      date: '2025-11-27',
      label: 'Mission financée par les ministres de l’ESA',
      sources: [s.esaMinisterial2025, s.esaSpaceSafety2025],
    },
    {
      id: 'espace-ramses-lancement',
      date: '2028-04-30',
      label: 'Lancement, en avril 2028',
      sources: [s.esaRamses],
    },
    {
      id: 'espace-ramses-arrivee',
      date: '2029-02-28',
      label: 'Arrivée auprès d’Apophis',
      sources: [s.esaRamses],
    },
    {
      id: 'espace-ramses-survol',
      date: '2029-04-13',
      label: 'Apophis passe à 32 000 km de la Terre',
      sources: [s.esaRamses],
    },
  ],
  sources: [s.esaRamses, s.esaSpaceSafety2025],
  link: {
    label: 'Site officiel',
    url: 'https://www.esa.int/Space_Safety/Planetary_Defence/Ramses_ESA_s_mission_to_asteroid_Apophis',
  },
}

export const zeroDebris: Project = {
  id: 'espace-zero-debris',
  theme: 'espace',
  name: 'Zéro débris en 2030',
  who: 'Les signataires de la Charte Zéro débris, autour de l’ESA',
  where: 'Les orbites autour de la Terre et de la Lune',
  summary:
    'Ne plus laisser aucun débris en orbite d’ici 2030 : chaque satellite doit partir proprement à la fin de sa mission.',
  milestones: [
    {
      id: 'espace-zero-debris-charte',
      date: '2023-11-06',
      label: 'Charte présentée au Sommet spatial de Séville',
      sources: [s.esaZeroDebrisLive2023],
    },
    {
      id: 'espace-zero-debris-douze-pays',
      date: '2024-05-22',
      label: 'Douze pays la signent, au Conseil de l’espace ESA-UE',
      sources: [s.esaZeroDebris12],
    },
    {
      id: 'espace-zero-debris-echeance',
      date: '2030-12-31',
      label: 'Échéance : plus aucun nouveau débris',
      sources: [s.esaZeroDebris12, s.esaZeroDebrisLive2023],
    },
  ],
  sources: [s.esaZeroDebris12, s.esaZeroDebris200],
  link: { label: 'La charte', url: 'https://esoc.esa.int/supporting-zero-debris-charter' },
}
