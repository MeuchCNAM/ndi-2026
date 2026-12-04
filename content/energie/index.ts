/*
 * The Énergie wrap (D-010, #13), built on the Océans model: 2006 → 2026 in
 * year order, then « Et maintenant ? », then the projects by their next
 * milestone. Every figure cites the source it was checked in; copy is French
 * with its typography (`’`, a non-breaking space before `: ; ! ? %`).
 */
import type { Wrap } from '../types'

import { img } from './images'
import { iter, mission300, tripleRenewables } from './projects'
import { s } from './sources'

export const energie: Wrap = {
  theme: 'energie',
  title: 'Énergie : 2006 → 2046',
  projects: [mission300, tripleRenewables, iter],
  slides: [
    {
      kind: 'year',
      color: 'theme',
      year: 2006,
      line: 'Énergie : ce qu’on a réussi, année après année.',
    },
    {
      kind: 'text',
      color: 'lavender',
      year: 2015,
      title: 'L’énergie pour tous',
      body: 'L’ONU en fait son 7ᵉ objectif : l’électricité pour tous et plus de renouvelables d’ici 2030.',
      sources: [s.unGoal7],
      link: { label: 'Site officiel', url: 'https://sdgs.un.org/goals/goal7' },
    },
    {
      kind: 'figure',
      color: 'blue',
      year: 2019,
      value: '−80 %',
      label: 'sur le prix des panneaux solaires, de 2010 à 2019.',
      detail:
        'Les prix des modules ont baissé des quatre cinquièmes en dix ans, ceux des installations sur les toits de presque deux tiers. En 2019, le monde installe environ 115 GW de solaire, un record, dans plus de 110 pays.',
      sources: [s.ieaSolarRoadAhead2019],
    },
    {
      kind: 'compare',
      color: 'coral',
      year: 2023,
      title: 'L’accès à l’électricité',
      past: { year: 2010, value: '84 %', label: 'de l’humanité', sources: [s.wbAccess2023] },
      now: {
        year: 2023,
        value: '92 %',
        label: 'de l’humanité, ou presque',
        sources: [s.wbAccess2025],
      },
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2024,
      image: img.ratcliffe,
      line: 'Septembre 2024 : Ratcliffe-on-Soar, dernière centrale au charbon du Royaume-Uni, ferme. Une première dans le G7.',
      sources: [s.govUkCop31, s.govUkCoal2024],
    },
    {
      kind: 'compare',
      color: 'lime',
      year: 2025,
      title: 'L’électricité solaire dans le monde',
      past: { year: 2015, value: '256', label: 'TWh produits', sources: [s.ember2026] },
      now: { year: 2025, value: '2 778', label: 'TWh produits', sources: [s.ember2026] },
    },
    {
      kind: 'figure',
      color: 'lavender',
      year: 2025,
      value: '2 pour 1',
      label: 'Le monde investit 2 dollars dans l’énergie propre pour 1 dans les fossiles.',
      detail:
        'En 2025, environ 2 200 milliards de dollars vont aux renouvelables, au nucléaire, aux réseaux, au stockage et à l’efficacité, contre 1 100 milliards au pétrole, au gaz et au charbon. Le solaire à lui seul : 450 milliards.',
      sources: [s.ieaInvestment2025],
    },
    {
      kind: 'photo',
      color: 'coral',
      year: 2025,
      image: img.noor,
      line: 'Pour la première fois, les renouvelables produisent plus d’électricité que le charbon dans le monde.',
      sources: [s.ember2026],
      link: {
        label: 'Le rapport Ember',
        url: 'https://ember-energy.org/latest-insights/global-electricity-review-2026/',
      },
    },
    {
      kind: 'switch',
      color: 'blue',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Trois chantiers, dans l’ordre du calendrier.',
    },
    { kind: 'project', color: 'lime', projectId: mission300.id },
    {
      kind: 'figure',
      color: 'lavender',
      value: '×3',
      label:
        'de capacité renouvelable d’ici 2030, par rapport à 2022 : l’objectif de la COP28, soit 11 000 GW.',
      detail:
        'Selon Ember, il suffirait que les nouvelles installations augmentent de 12 % par an de 2026 à 2030. L’AIE voit encore un écart entre les plans des pays et l’objectif.',
      sources: [s.unNewsCop28, s.emberTripling2025, s.ieaTripling2025],
    },
    { kind: 'project', color: 'coral', projectId: tripleRenewables.id },
    {
      kind: 'year',
      color: 'blue',
      year: 2034,
      line: 'ITER doit lancer ses premières expériences de fusion.',
    },
    { kind: 'project', color: 'lime', projectId: iter.id },
    {
      kind: 'remains',
      color: 'lavender',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '666 M',
          label: 'de personnes sans électricité en 2023, dont 85 % en Afrique subsaharienne.',
          sources: [s.wbAccess2025],
        },
        {
          value: '2,1 Md',
          label: 'de personnes cuisinent encore avec des combustibles polluants.',
          sources: [s.wbAccess2025],
        },
        {
          value: '33 %',
          label: 'de l’électricité mondiale vient encore du charbon.',
          sources: [s.ember2026],
        },
      ],
    },
    {
      kind: 'recap',
      color: 'theme',
      title: 'Énergie, en 3 chiffres',
      figures: [
        {
          value: '−80 %',
          label: 'sur le prix des modules solaires, de 2010 à 2019',
          sources: [s.ieaSolarRoadAhead2019],
        },
        { value: '92 %', label: 'de l’humanité a l’électricité', sources: [s.wbAccess2025] },
        {
          value: '2025',
          label: 'les renouvelables passent devant le charbon',
          sources: [s.ember2026],
        },
      ],
    },
  ],
}
