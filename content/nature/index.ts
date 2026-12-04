/*
 * The Nature wrap: life on land, 2006 → 2046 (the ocean has its own wrap).
 *
 * Built like content/oceans/: 2006 → 2026 in year order (species the IUCN
 * moved down its Red List, land under protection, forests), then « Et
 * maintenant ? », then three restoration programmes by their next milestone.
 * Every figure cites the source it was checked in; content/content.test.ts
 * fails otherwise. Copy is French, short, with French typography: `’`, and a
 * non-breaking space (U+00A0) before `: ; ! ? %`, inside `« »` and in thousands.
 */
import type { Wrap } from '../types'

import { img } from './images'
import { bonnChallenge, euRestoration, greatGreenWall } from './projects'
import { s } from './sources'

export const nature: Wrap = {
  theme: 'nature',
  title: 'Nature : 2006 → 2046',
  projects: [euRestoration, bonnChallenge, greatGreenWall],
  slides: [
    {
      kind: 'year',
      color: 'theme',
      year: 2006,
      line: 'Nature : ce qu’on a réussi sur terre, année après année.',
    },
    {
      kind: 'text',
      color: 'lavender',
      year: 2016,
      title: 'Le panda n’est plus « en danger »',
      body: '4 septembre 2016 : l’UICN le classe « vulnérable ». Ses forêts, protégées et replantées, l’ont fait remonter.',
      sources: [s.iucnPanda2016],
    },
    {
      kind: 'photo',
      color: 'coral',
      year: 2018,
      image: img.mountainGorilla,
      line: 'Le gorille de montagne sort du « danger critique » : plus de 1 000 en 2018, contre environ 680 en 2008.',
      sources: [s.iucnGorilla2018],
    },
    {
      kind: 'figure',
      color: 'blue',
      year: 2020,
      value: '6 200',
      label: 'bisons d’Europe en liberté en 2019, contre 1 800 en 2003.',
      detail:
        'Au début du XXe siècle, il ne survivait plus qu’en captivité. Réintroduit à partir des années 1950, il passe de « vulnérable » à « quasi menacé » en décembre 2020. Une limite : seuls huit troupeaux sont assez grands pour rester viables à long terme.',
      sources: [s.iucnBison2020],
    },
    {
      kind: 'text',
      color: 'lavender',
      year: 2022,
      title: '30 % de la planète à protéger',
      body: 'À Montréal, le monde adopte 23 cibles pour 2030, dont 30 % des terres et des mers protégées.',
      sources: [s.cbdDecision15_4],
      link: { label: 'Site officiel', url: 'https://www.cbd.int/gbf' },
    },
    {
      kind: 'photo',
      color: 'lime',
      year: 2024,
      image: img.iberianLynx,
      line: 'Le lynx pardelle n’est plus « en danger » : 62 adultes en 2001, plus de 2 000 avec les petits.',
      sources: [s.iucnLynx2024],
    },
    {
      kind: 'compare',
      color: 'blue',
      year: 2024,
      title: 'Les terres protégées',
      past: { year: 2012, value: '12,7 %', label: 'des terres', sources: [s.ppr2012] },
      now: {
        year: 2024,
        value: '17,6 %',
        label: 'des terres et eaux douces',
        sources: [s.ppr2024],
      },
    },
    {
      kind: 'figure',
      color: 'coral',
      year: 2025,
      value: '−38 %',
      label: 'de forêts rasées chaque année dans le monde, depuis les années 1990.',
      detail:
        '17,6 millions d’hectares déboisés par an en 1990–2000, 10,9 millions en 2015–2025, selon l’évaluation mondiale des forêts de la FAO publiée en octobre 2025. La déforestation ralentit. Elle ne s’arrête pas.',
      sources: [s.fra2025],
    },
    {
      kind: 'switch',
      color: 'lavender',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Trois chantiers pour réparer les terres, dans l’ordre du calendrier.',
    },
    { kind: 'project', color: 'blue', projectId: euRestoration.id },
    {
      kind: 'figure',
      color: 'lavender',
      value: '81 %',
      label: 'des habitats de l’Union européenne sont en mauvais état. D’où la loi.',
      sources: [s.ecNatureRestoration],
    },
    { kind: 'project', color: 'coral', projectId: bonnChallenge.id },
    {
      kind: 'year',
      color: 'theme',
      year: 2030,
      line: 'L’échéance que le monde s’est fixée pour restaurer ses terres.',
    },
    { kind: 'project', color: 'lime', projectId: greatGreenWall.id },
    {
      kind: 'remains',
      color: 'lavender',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '73 %',
          label: 'de baisse moyenne des populations sauvages suivies, de 1970 à 2020.',
          sources: [s.lpr2024],
        },
        {
          value: '10,9 M',
          label: 'd’hectares de forêt encore rasés chaque année.',
          sources: [s.fra2025],
        },
        {
          value: '8,5 %',
          label: 'seulement des terres sont à la fois protégées et reliées entre elles.',
          sources: [s.ppr2024],
        },
      ],
    },
    {
      kind: 'recap',
      color: 'theme',
      title: 'Nature, en 3 chiffres',
      figures: [
        { value: '17,6 %', label: 'des terres et eaux douces protégées', sources: [s.ppr2024] },
        {
          value: '2 000+',
          label: 'lynx pardelles en 2024, jeunes compris',
          sources: [s.iucnLynx2024],
        },
        {
          value: '−38 %',
          label: 'de déforestation annuelle depuis les années 1990',
          sources: [s.fra2025],
        },
      ],
    },
  ],
}
