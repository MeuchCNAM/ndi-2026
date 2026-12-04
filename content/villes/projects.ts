/*
 * The Villes projects to follow (2026 → 2046): real, under way, each with
 * dated milestones (some passed, some to come) for « Nouvelle étape ».
 * Ids are stored by Mon musée: never rename one once it has shipped.
 */
import type { Project } from '../types'

import { s } from './sources'

export const grandParisExpress: Project = {
  id: 'villes-grand-paris-express',
  theme: 'villes',
  name: 'Le Grand Paris Express',
  who: 'La Société des grands projets, avec Île-de-France Mobilités',
  where: 'Paris et sa banlieue',
  summary:
    'Quatre nouvelles lignes de métro autour de Paris (15, 16, 17 et 18), et la ligne 14 prolongée.',
  milestones: [
    {
      id: 'villes-gpe-ligne-14',
      date: '2024-06-24',
      label: 'La ligne 14 prolongée jusqu’à Orly et Saint-Denis',
      sources: [s.ratpLigne14_2024],
    },
    {
      id: 'villes-gpe-ligne-15-sud',
      date: '2027-12-31',
      label: 'Mise en service de la ligne 15 Sud, à l’automne',
      sources: [s.sgpConseil2026],
    },
    {
      id: 'villes-gpe-ligne-18-orly',
      date: '2027-12-31',
      label: 'La ligne 18 relie le plateau de Saclay à Orly',
      sources: [s.sgpConseil2026],
    },
  ],
  sources: [s.sgpConseil2026, s.ratpLigne14_2024],
  link: { label: 'Site officiel', url: 'https://www.societedesgrandsprojets.fr/' },
}

export const climateNeutralCities: Project = {
  id: 'villes-mission-100-villes',
  theme: 'villes',
  name: '100 villes neutres pour le climat',
  who: 'La Commission européenne et 112 villes d’Europe',
  where: 'Les 27 pays de l’Union et des pays associés',
  summary:
    'Des villes pilotes visent la neutralité carbone dès 2030, pour montrer la voie à toutes les autres d’ici 2050.',
  milestones: [
    {
      id: 'villes-mission-100-villes-selection',
      date: '2022-04-28',
      label: 'Les villes de la mission sont choisies',
      sources: [s.ecCities2022],
    },
    {
      id: 'villes-mission-100-villes-label',
      date: '2025-10-15',
      label: '103 villes ont leur plan validé et le label de la mission',
      sources: [s.ecCities103],
    },
    {
      id: 'villes-mission-100-villes-2030',
      date: '2030-12-31',
      label: 'Échéance : 100 villes neutres pour le climat',
      sources: [s.ecCitiesMission],
    },
  ],
  sources: [s.ecCitiesMission, s.ecCities2022],
  link: { label: 'Site officiel', url: s.ecCitiesMission.url },
}
