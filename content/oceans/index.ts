/*
 * The Océans wrap: the reference the other themes copy (D-010).
 *
 * One folder per theme: `index.ts` (the slides), `projects.ts`, `sources.ts`.
 * Every figure cites the source it was checked in; content/content.test.ts
 * fails otherwise. Copy is French, short, with French typography: `’`, and a
 * non-breaking space (U+00A0) before `: ; ! ? %` and inside `« »`.
 */
import type { Wrap } from '../types'

import { fishingSubsidies, highSeasTreaty, thirtyByThirty } from './projects'
import { s } from './sources'

export const oceans: Wrap = {
  theme: 'oceans',
  title: 'Océans : 2006 → 2046',
  projects: [highSeasTreaty, thirtyByThirty, fishingSubsidies],
  slides: [
    {
      kind: 'text',
      color: 'theme',
      title: 'Océans',
      body: '2006 → 2026 : ce qu’on a réussi.',
    },
    {
      kind: 'figure',
      color: 'blue',
      value: '10 %',
      label: 'de l’océan est officiellement protégé. Cap franchi en avril 2026.',
      detail:
        'En 2010, les pays s’étaient fixé 10 % d’océan protégé pour 2020 (objectif 11 d’Aichi). C’est fait en 2026 : en retard, mais fait. Le chiffre compte les aires protégées et les autres zones de conservation recensées par l’ONU et l’UICN.',
      sources: [s.iucnOcean10, s.cbdAichi11],
    },
    {
      kind: 'figure',
      color: 'lime',
      value: '93 %',
      label:
        'Les baleines à bosse de l’Atlantique Sud-Ouest sont revenues à 93 % de leur population d’avant la chasse.',
      detail:
        'Environ 27 000 en 1830, à peine 450 au milieu des années 1950. Leur protection a suffi à les ramener. Estimation publiée en 2019, avec une marge de 73 à 100 %.',
      sources: [s.zerbini2019],
    },
    {
      kind: 'figure',
      color: 'coral',
      value: '+28 %',
      label: 'de tortues vertes depuis les années 1970. En 2025, elles ne sont plus « en danger ».',
      detail:
        'Le 10 octobre 2025, l’UICN fait passer la tortue verte de « En danger » à « Préoccupation mineure ». Plages de ponte protégées, filets équipés pour les laisser sortir, commerce freiné : des décennies d’efforts. Certaines populations restent menacées, comme au récif de Raine Island, en Australie.',
      sources: [s.iucnRedList2025],
    },
    {
      kind: 'figure',
      color: 'lavender',
      value: '77 %',
      label: 'du poisson pêché dans le monde vient de stocks exploités durablement.',
      detail:
        'C’est la part des débarquements (77,2 %) issue de stocks en bonne santé, selon la plus vaste évaluation de la FAO : 2 570 stocks, 2025. Là où la pêche est gérée sur des bases scientifiques, les stocks se reconstituent.',
      sources: [s.faoStocks2025],
    },
    {
      kind: 'figure',
      color: 'blue',
      value: '2/3',
      label: 'de l’océan n’appartiennent à aucun pays. Depuis 2026, un traité les protège.',
      detail:
        'Après près de 20 ans de discussions, le traité sur la haute mer (accord BBNJ) est adopté par consensus le 19 juin 2023. Il entre en vigueur le 17 janvier 2026 et permet, pour la première fois, de créer des aires marines protégées en haute mer.',
      sources: [s.iucnOcean10, s.unBbnjHistory, s.unBbnj],
    },
    {
      kind: 'figure',
      color: 'lime',
      value: '2025',
      label: 'L’OMC interdit les subventions à la pêche illégale et aux stocks surexploités.',
      detail:
        'Adopté en juin 2022, l’accord entre en vigueur le 15 septembre 2025. C’est le premier accord multilatéral de l’OMC centré sur l’environnement.',
      sources: [s.wtoFish2025, s.wtoFishTopic],
    },
    {
      kind: 'switch',
      color: 'coral',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Trois chantiers à suivre.',
    },
    { kind: 'project', color: 'blue', projectId: highSeasTreaty.id },
    { kind: 'project', color: 'lime', projectId: thirtyByThirty.id },
    { kind: 'project', color: 'lavender', projectId: fishingSubsidies.id },
    {
      kind: 'remains',
      color: 'coral',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '35,5 %',
          label: 'des stocks de poissons sont encore surexploités, contre 10 % en 1974.',
          sources: [s.faoStocks2025, s.wtoFish2025],
        },
        {
          value: '1,66 %',
          label: 'seulement de la haute mer est protégée.',
          sources: [s.iucnOcean10],
        },
        {
          value: '22 Md$',
          label: 'de subventions nuisibles versées chaque année à la pêche.',
          sources: [s.wtoFish2025],
        },
      ],
    },
    {
      kind: 'recap',
      color: 'theme',
      title: 'Océans, en 3 chiffres',
      figures: [
        { value: '10 %', label: 'de l’océan protégé', sources: [s.iucnOcean10] },
        {
          value: '93 %',
          label: 'des baleines à bosse d’avant la chasse, revenues',
          sources: [s.zerbini2019],
        },
        { value: '2026', label: 'un traité pour la haute mer', sources: [s.unBbnj] },
      ],
    },
  ],
}
