/*
 * The Villes wrap (#18), built like content/oceans/: 2006 → 2026 in year
 * order, one measured win after another (a cable car, a bike network, cleaner
 * air in Paris and London, a river to swim in), then « Et maintenant ? », then
 * the projects by their next milestone. Every figure cites the page it was
 * checked in; content/content.test.ts and colors.test.ts fail otherwise.
 * The theme colour is a pink: it never sits next to `coral` or `lime`.
 */
import type { Wrap } from '../types'

import { img } from './images'
import { climateNeutralCities, grandParisExpress } from './projects'
import { s } from './sources'

export const villes: Wrap = {
  theme: 'villes',
  title: 'Villes : 2006 → 2046',
  projects: [grandParisExpress, climateNeutralCities],
  slides: [
    {
      kind: 'year',
      color: 'theme',
      year: 2006,
      line: 'Villes : ce qu’on a réussi, année après année.',
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2008,
      image: img.metrocable,
      line: 'Medellín ouvre la ligne J de son Metrocable : 2,7 km de télécabine, de La Aurora à San Javier en 12 minutes.',
      sources: [s.metroMedellinLineJ],
      link: { label: 'Site officiel', url: s.metroMedellinLineJ.url },
    },
    {
      kind: 'figure',
      color: 'coral',
      year: 2011,
      value: '9 %',
      label: 'des trajets mécanisés se font à vélo à Séville, contre une part négligeable en 2006.',
      detail:
        'De 2006 à 2011, Séville construit d’un coup un réseau de pistes cyclables séparées des voitures, continu et connecté. Une ville sans tradition du vélo s’y met.',
      sources: [s.marquesSeville2014, s.marquesSeville2015],
    },
    {
      kind: 'compare',
      color: 'lavender',
      title: 'Morts liées à l’air pollué en Île-de-France',
      past: { year: 2010, value: '10 000', label: 'par an', sources: [s.airparif2024] },
      now: { year: 2019, value: '6 200', label: 'par an', sources: [s.airparif2024] },
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2019,
      image: img.ulezSign,
      line: '8 avril 2019 : Londres lance la première zone à ultra-faibles émissions ouverte 24 h sur 24.',
      sources: [s.glaInnerUlez2023],
    },
    {
      kind: 'figure',
      color: 'lime',
      year: 2023,
      value: '−46 %',
      label: 'de dioxyde d’azote dans le centre de Londres, comparé à un Londres sans la zone.',
      detail:
        'Estimation du bilan publié en février 2023. Dans tout l’intérieur de Londres, le gain est de 21 %.',
      sources: [s.glaInnerUlez2023],
    },
    {
      kind: 'text',
      color: 'lavender',
      year: 2024,
      title: 'Londres passe sous la limite',
      body: 'Pour la première fois, l’air de Londres respecte la limite légale de dioxyde d’azote. En 2019, on prévoyait 193 ans d’attente sans nouvelles mesures.',
      sources: [s.glaNo2Limits2025],
    },
    {
      kind: 'figure',
      color: 'coral',
      year: 2024,
      value: '11,2 %',
      label: 'des trajets dans Paris se font à vélo, contre 4,3 % en voiture.',
      detail:
        'Résultats de l’Enquête mobilité par GPS de l’Institut Paris Région, publiés en avril 2024 : 3 337 Franciliens suivis d’octobre 2022 à avril 2023.',
      sources: [s.parisVelo2024],
    },
    {
      kind: 'text',
      color: 'blue',
      year: 2025,
      title: 'On se baigne dans la Seine',
      body: '5 juillet 2025 : trois sites ouvrent à Paris. La baignade y était interdite depuis 1923.',
      sources: [s.parisSeineInvitation2025, s.parisSeine2025],
      link: { label: 'Site officiel', url: s.parisSeine2025.url },
    },
    {
      kind: 'switch',
      color: 'theme',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Deux chantiers, dans l’ordre du calendrier.',
    },
    { kind: 'project', color: 'lavender', projectId: grandParisExpress.id },
    {
      kind: 'year',
      color: 'coral',
      year: 2030,
      line: 'L’échéance des villes pilotes de l’Union européenne.',
    },
    { kind: 'project', color: 'blue', projectId: climateNeutralCities.id },
    {
      kind: 'remains',
      color: 'lavender',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '99 %',
          label: 'des humains respirent un air au-dessus des seuils de l’OMS (2019).',
          sources: [s.whoAir2024],
        },
        {
          value: '85 %',
          label: 'des Franciliens restent exposés à trop de dioxyde d’azote pour l’OMS.',
          sources: [s.airparif2024],
        },
        {
          value: '> 70 %',
          label: 'des émissions mondiales de CO₂ viennent des villes.',
          sources: [s.ecCities103],
        },
      ],
    },
    {
      kind: 'recap',
      color: 'theme',
      title: 'Villes, en 3 chiffres',
      figures: [
        {
          value: '−45 %',
          label: 'de dioxyde d’azote en Île-de-France en 10 ans',
          sources: [s.airparif2024],
        },
        { value: '11,2 %', label: 'des trajets dans Paris à vélo', sources: [s.parisVelo2024] },
        {
          value: '107',
          label: 'villes européennes labellisées pour viser la neutralité carbone',
          sources: [s.ecCitiesMission],
        },
      ],
    },
  ],
}
