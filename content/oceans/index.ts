/*
 * The Océans wrap: the reference the other themes copy (D-010, #52).
 *
 * One folder per theme: `index.ts` (the slides), `projects.ts`, `sources.ts`,
 * `images.ts`. It tells time: 2006 → 2026 in year order, one win after
 * another, then « Et maintenant ? », then the projects by their next
 * milestone. Every figure cites the source it was checked in, and no two
 * neighbouring slides share a kind; content/content.test.ts fails otherwise.
 * Copy is French, short, with French typography: `’`, and a non-breaking
 * space (U+00A0) before `: ; ! ? %` and inside `« »`.
 */
import type { Wrap } from '../types'

import { img } from './images'
import { fishingSubsidies, highSeasTreaty, thirtyByThirty } from './projects'
import { s } from './sources'

export const oceans: Wrap = {
  theme: 'oceans',
  title: 'Océans : 2006 → 2046',
  projects: [highSeasTreaty, fishingSubsidies, thirtyByThirty],
  slides: [
    {
      kind: 'year',
      color: 'theme',
      year: 2006,
      line: 'Océans : ce qu’on a réussi, année après année.',
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2006,
      image: img.monkSeal,
      line: 'Les États-Unis protègent Papahānaumokuākea, au nord-ouest d’Hawaï : la plus grande aire marine protégée du monde à l’époque.',
      sources: [s.noaaPapahanaumokuakea],
      link: { label: 'Site officiel', url: 'https://sanctuaries.noaa.gov/papahanaumokuakea/' },
    },
    {
      kind: 'figure',
      color: 'lime',
      year: 2016,
      value: '1,55 M',
      label:
        'de km² protégés en mer de Ross, en Antarctique : la plus grande aire marine protégée du monde à sa création.',
      detail:
        'Décidée en octobre 2016 par les 24 pays de la CCAMLR et l’Union européenne, en vigueur le 1er décembre 2017. Les zones de recherche couvrent 28 % de l’aire ; ailleurs, la pêche est interdite. Une limite : la protection vaut d’abord pour 35 ans.',
      sources: [s.iucnRossSea2016],
    },
    {
      kind: 'photo',
      color: 'lavender',
      year: 2018,
      image: img.blueHole,
      line: 'Le récif du Belize, deuxième plus grand du monde, sort de la liste du patrimoine en péril.',
      sources: [s.unescoBelize2018, s.iucnBelize2018],
      link: { label: 'Fiche UNESCO', url: 'https://whc.unesco.org/en/list/764/' },
    },
    {
      kind: 'figure',
      color: 'coral',
      year: 2019,
      value: '93 %',
      label:
        'Les baleines à bosse de l’Atlantique Sud-Ouest sont revenues à 93 % de leur population d’avant la chasse.',
      detail:
        'Environ 27 000 en 1830, à peine 450 au milieu des années 1950. Leur protection a suffi à les ramener. Estimation publiée en 2019, avec une marge de 73 à 100 %.',
      sources: [s.zerbini2019],
    },
    {
      kind: 'text',
      color: 'blue',
      year: 2023,
      title: 'Un traité pour la haute mer',
      body: '19 juin 2023 : l’ONU adopte l’accord BBNJ. Les deux tiers de l’océan, hors de tout pays, auront enfin des règles communes.',
      sources: [s.unBbnjHistory, s.iucnOcean10],
      link: { label: 'Site officiel', url: 'https://www.un.org/bbnjagreement/en' },
    },
    {
      kind: 'photo',
      color: 'lime',
      year: 2025,
      image: img.greenTurtle,
      line: 'La tortue verte n’est plus « en danger » : +28 % depuis les années 1970.',
      sources: [s.iucnRedList2025],
    },
    {
      kind: 'figure',
      color: 'lavender',
      year: 2025,
      value: '77 %',
      label: 'du poisson pêché dans le monde vient de stocks exploités durablement.',
      detail:
        'C’est la part des débarquements (77,2 %) issue de stocks en bonne santé, selon la plus vaste évaluation de la FAO : 2 570 stocks, 2025. Là où la pêche est gérée sur des bases scientifiques, les stocks se reconstituent.',
      sources: [s.faoStocks2025],
    },
    {
      kind: 'text',
      color: 'coral',
      year: 2025,
      title: 'Fini, l’argent public pour la pêche illégale',
      body: '15 septembre 2025 : l’accord de l’OMC entre en vigueur. Plus de subventions à la pêche illégale ni aux stocks surexploités.',
      sources: [s.wtoFish2025],
      link: {
        label: 'Site officiel',
        url: 'https://www.wto.org/english/tratop_e/rulesneg_e/fish_e/fish_e.htm',
      },
    },
    {
      kind: 'compare',
      color: 'blue',
      year: 2026,
      title: 'L’océan protégé',
      past: { year: 2010, value: '1 %', label: 'de l’océan', sources: [s.iucnOceanNow2010] },
      now: { year: 2026, value: '10 %', label: 'de l’océan', sources: [s.iucnOcean10] },
    },
    {
      kind: 'switch',
      color: 'coral',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Trois chantiers, dans l’ordre du calendrier.',
    },
    { kind: 'project', color: 'blue', projectId: highSeasTreaty.id },
    {
      kind: 'figure',
      color: 'lavender',
      value: '22 Md$',
      label:
        'd’aides publiques nuisibles versées chaque année à la pêche. La prochaine cible de l’OMC.',
      sources: [s.wtoFish2025],
    },
    { kind: 'project', color: 'lime', projectId: fishingSubsidies.id },
    {
      kind: 'year',
      color: 'coral',
      year: 2030,
      line: 'L’échéance que le monde s’est fixée pour protéger l’océan.',
    },
    { kind: 'project', color: 'blue', projectId: thirtyByThirty.id },
    {
      kind: 'remains',
      color: 'lavender',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '35,5 %',
          label: 'des stocks de poissons sont encore surexploités, contre 10 % en 1974.',
          sources: [s.faoStocks2025, s.wtoFish2025],
        },
        {
          value: '84 %',
          label: 'des récifs coralliens ont eu assez chaud pour blanchir, de 2023 à 2025.',
          sources: [s.noaaCoral2026],
        },
        {
          value: '1,66 %',
          label: 'seulement de la haute mer est protégée.',
          sources: [s.iucnOcean10],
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
