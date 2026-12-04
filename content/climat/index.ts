/*
 * The Climat wrap, built like content/oceans/ (D-010, #52): 2006 → 2026 in
 * year order, one sourced win after another, then « Et maintenant ? », then
 * the projects by their next milestone, what remains, and the recap.
 * Copy is French, short, with French typography: `’`, and a non-breaking
 * space (U+00A0) before `: ; ! ? %` and inside `« »`.
 */
import type { Wrap } from '../types'

import { img } from './images'
import { earlyWarnings, euClimateLaw, kigali } from './projects'
import { s } from './sources'

export const climat: Wrap = {
  theme: 'climat',
  title: 'Climat : 2006 → 2046',
  projects: [earlyWarnings, kigali, euClimateLaw],
  slides: [
    {
      kind: 'year',
      color: 'theme',
      year: 2006,
      line: 'Climat : ce qu’on a réussi, année après année.',
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2007,
      image: img.cycloneShelter,
      line: 'Au Bangladesh, alertes et abris marchent : le cyclone Sidr tue cent fois moins que celui de 1970.',
      sources: [s.haque2012],
    },
    {
      kind: 'text',
      color: 'coral',
      year: 2009,
      title: 'Un traité ratifié par tous',
      body: 'Septembre 2009 : les 196 pays du monde ont ratifié le Protocole de Montréal, qui protège la couche d’ozone.',
      sources: [s.canadaMontreal, s.ozoneDecisionXxi1],
      link: { label: 'Site officiel', url: 'https://ozone.unep.org/treaties/montreal-protocol' },
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2015,
      image: img.parisAdoption,
      line: '12 décembre 2015, au Bourget : l’Accord de Paris est adopté. 194 parties l’ont ratifié depuis.',
      sources: [s.untcParis],
      link: {
        label: 'Site officiel',
        url: 'https://unfccc.int/process-and-meetings/the-paris-agreement',
      },
    },
    {
      kind: 'text',
      color: 'lavender',
      year: 2016,
      title: 'Kigali : la chasse aux HFC',
      body: 'Octobre 2016 : les pays du Protocole de Montréal décident de réduire les HFC. De 0,3 à 0,5 °C de réchauffement évités d’ici 2100.',
      sources: [s.ozoneKigali, s.unNewsOzone2023],
    },
    {
      kind: 'figure',
      color: 'coral',
      year: 2023,
      value: '2066',
      label: 'L’année où la couche d’ozone devrait être réparée au-dessus de l’Antarctique.',
      detail:
        'Près de 99 % des substances interdites par le Protocole de Montréal ont disparu. Selon l’évaluation de l’ONU publiée en janvier 2023, la couche d’ozone retrouve ses valeurs de 1980 vers 2040 presque partout, vers 2045 en Arctique, vers 2066 en Antarctique.',
      sources: [s.unNewsOzone2023],
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2024,
      image: img.ratcliffe,
      line: 'Le Royaume-Uni ferme sa dernière centrale à charbon, à Ratcliffe-on-Soar. Ses émissions ont baissé de moitié depuis 1990.',
      sources: [s.cccProgress2025],
    },
    {
      kind: 'compare',
      color: 'lime',
      year: 2024,
      title: 'Les pays équipés d’alertes multirisques',
      past: { year: 2015, value: '52', label: 'pays', sources: [s.wmoWorldMetDay2025] },
      now: { year: 2024, value: '108', label: 'pays', sources: [s.wmoWorldMetDay2025] },
    },
    {
      kind: 'figure',
      color: 'lavender',
      year: 2025,
      value: '−39 %',
      label:
        'd’émissions dans l’Union européenne depuis 1990, pendant que son économie grandissait de 74 %.',
      detail:
        'En 2025, les émissions nettes de l’Union ont encore baissé de 1,6 % sur un an. L’électricité au charbon est tombée à un plus bas historique, le solaire a produit 19 % de plus. Chiffres provisoires de la Commission européenne, publiés en 2026.',
      sources: [s.ecProgress2026],
    },
    {
      kind: 'text',
      color: 'coral',
      year: 2025,
      title: 'Le trou se referme',
      body: '2025 : le trou de la couche d’ozone est le cinquième plus petit depuis 1992. Il s’est refermé le 1er décembre.',
      sources: [s.wmoOzone2025],
      link: {
        label: 'Source OMM',
        url: 'https://wmo.int/media/news/small-and-short-lived-2025-ozone-hole-confirms-long-term-recovery-trend',
      },
    },
    {
      kind: 'switch',
      color: 'blue',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Trois chantiers, dans l’ordre du calendrier.',
    },
    { kind: 'project', color: 'lime', projectId: earlyWarnings.id },
    {
      kind: 'year',
      color: 'lavender',
      year: 2029,
      line: 'L’étape suivante de l’amendement de Kigali, pour les pays développés.',
    },
    { kind: 'project', color: 'coral', projectId: kigali.id },
    {
      kind: 'figure',
      color: 'lavender',
      value: '−90 %',
      label:
        'd’émissions nettes d’ici 2040 dans l’Union européenne : c’est dans la loi depuis avril 2026.',
      sources: [s.ecClimateLaw, s.epClimateLaw2040],
    },
    { kind: 'project', color: 'blue', projectId: euClimateLaw.id },
    {
      kind: 'remains',
      color: 'lavender',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '1,55 °C',
          label: 'de réchauffement en 2024, l’année la plus chaude jamais mesurée.',
          sources: [s.wmo2024Warmest],
        },
        {
          value: '+3,5 ppm',
          label: 'de CO₂ dans l’air en 2024 : la plus forte hausse jamais mesurée.',
          sources: [s.wmoCo2Record2025],
        },
        {
          value: '2,8 °C',
          label: 'de réchauffement ce siècle si les politiques actuelles ne changent pas.',
          sources: [s.unNewsGap2025],
        },
      ],
    },
    {
      kind: 'recap',
      color: 'theme',
      title: 'Climat, en 3 chiffres',
      figures: [
        { value: '2066', label: 'la couche d’ozone réparée', sources: [s.unNewsOzone2023] },
        {
          value: '−39 %',
          label: 'd’émissions en Europe depuis 1990',
          sources: [s.ecProgress2026],
        },
        { value: '119', label: 'pays équipés d’alertes en 2025', sources: [s.wmoMhews2025] },
      ],
    },
  ],
}
