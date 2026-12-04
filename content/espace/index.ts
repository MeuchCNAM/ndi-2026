/*
 * The Espace wrap (#19), built like content/oceans/: space that serves life
 * on Earth (free images, disaster maps, carbon counts) and humanity's reach
 * (reusable rockets, a deflected asteroid, the farthest crew).
 *
 * 2008 → 2026 in year order, then « Et maintenant ? », then the projects by
 * their next milestone. Every figure cites the source it was checked in;
 * content/content.test.ts fails otherwise. French typography: `’`, and a
 * non-breaking space (U+00A0) before `: ; ! ? %`, inside `« »`, in thousands.
 */
import type { Wrap } from '../types'

import { img } from './images'
import { co2m, ramses, zeroDebris } from './projects'
import { s } from './sources'

export const espace: Wrap = {
  theme: 'espace',
  title: 'Espace : 2006 → 2046',
  projects: [co2m, ramses, zeroDebris],
  slides: [
    {
      kind: 'year',
      color: 'theme',
      year: 2008,
      line: 'Espace : ce que les satellites ont changé, ici-bas.',
    },
    {
      kind: 'compare',
      color: 'blue',
      title: 'Les images Landsat deviennent gratuites',
      past: {
        year: 2001,
        value: '19',
        label: 'mille images vendues, l’année record',
        sources: [s.nasaLandsat15Years],
      },
      now: {
        year: 2008,
        value: '86',
        label: 'mille images téléchargées gratuitement',
        sources: [s.nasaLandsat15Years],
      },
    },
    {
      kind: 'text',
      color: 'lime',
      year: 2014,
      title: 'Copernicus ouvre les yeux',
      body: '3 avril 2014 : Sentinel-1A décolle. Son radar voit la Terre jour et nuit, par tous les temps. Données gratuites.',
      sources: [s.esaSentinel1a2014],
      link: { label: 'Site officiel', url: 'https://www.copernicus.eu/fr' },
    },
    {
      kind: 'photo',
      color: 'lavender',
      year: 2015,
      image: img.falconStage,
      line: '21 décembre 2015 : pour la première fois, un étage de fusée qui a lancé des satellites revient se poser debout.',
      sources: [s.planetaryFalcon2015],
    },
    {
      kind: 'text',
      color: 'coral',
      year: 2021,
      title: 'Webb s’envole',
      body: '25 décembre 2021 : une Ariane 5 lance le télescope James Webb. Il va voir les premières galaxies.',
      sources: [s.esaWebb2021],
      link: { label: 'Site officiel', url: 'https://www.esa.int/webb' },
    },
    {
      kind: 'figure',
      color: 'blue',
      year: 2022,
      value: '32 min',
      label: 'de moins pour faire le tour de son astéroïde : DART a dévié Dimorphos.',
      detail:
        'Le 26 septembre 2022, la sonde de la NASA percute Dimorphos. Son orbite passe de 11 h 55 à 11 h 23, à 2 minutes près. La mission visait 73 secondes au minimum : c’est la première fois que l’humanité déplace un astre.',
      sources: [s.nasaDart2022],
      link: { label: 'Site officiel', url: 'https://science.nasa.gov/mission/dart/' },
    },
    {
      kind: 'photo',
      color: 'lime',
      year: 2022,
      image: img.dimorphos,
      line: 'Dimorphos, onze secondes avant l’impact. La dernière image entière prise par DART.',
      sources: [s.nasaDart2022],
    },
    {
      kind: 'figure',
      color: 'lavender',
      year: 2025,
      value: '1 000',
      label:
        'activations de la Charte « Espace et catastrophes majeures » : ses satellites cartographient les sinistres pour les secours.',
      detail:
        'Fondée par l’ESA, le CNES et l’Agence spatiale canadienne, la Charte fonctionne depuis le 1ᵉʳ novembre 2000. Sa 1 000e activation, le 3 novembre 2025, suit un séisme en Afghanistan. 17 agences, plus de 270 satellites, 146 pays aidés.',
      sources: [s.charter1000],
      link: { label: 'Site officiel', url: 'https://disasterscharter.org' },
    },
    {
      kind: 'photo',
      color: 'coral',
      year: 2026,
      image: img.earthset,
      line: '6 avril 2026 : les quatre d’Artemis II vont plus loin de la Terre que personne avant eux.',
      sources: [s.nasaArtemisRecord2026],
      link: { label: 'Site officiel', url: 'https://www.nasa.gov/mission/artemis-ii/' },
    },
    {
      kind: 'text',
      color: 'blue',
      year: 2026,
      title: 'Hera arrive sur les lieux de l’impact',
      body: 'Novembre 2026 : la sonde européenne tourne autour de Didymos et Dimorphos. Elle va mesurer le cratère laissé par DART.',
      sources: [s.esaHeraArrival2026, s.dlrHera2026],
      link: {
        label: 'Site officiel',
        url: 'https://www.esa.int/articles/hera-spacecraft-in-rectangular-orbit-around-target-asteroids',
      },
    },
    {
      kind: 'switch',
      color: 'coral',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Trois chantiers, dans l’ordre du calendrier.',
    },
    { kind: 'project', color: 'lavender', projectId: co2m.id },
    {
      kind: 'year',
      color: 'lime',
      year: 2029,
      line: 'L’astéroïde Apophis frôle la Terre. Une sonde européenne l’attend.',
    },
    { kind: 'project', color: 'blue', projectId: ramses.id },
    {
      kind: 'figure',
      color: 'coral',
      value: '200+',
      label: 'signataires de la Charte Zéro débris, dans plus de 30 pays.',
      detail:
        'Des États, des agences, des entreprises et des associations. L’Espagne est devenue le 21e État signataire en 2025. Tous visent le même cap : plus aucun nouveau débris en 2030.',
      sources: [s.esaZeroDebris200],
    },
    { kind: 'project', color: 'lavender', projectId: zeroDebris.id },
    {
      kind: 'remains',
      color: 'lime',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '1,2 M',
          label: 'débris de plus d’1 cm en orbite.',
          sources: [s.esaSpaceEnv2025],
        },
        {
          value: '300+',
          label: 'lancements en 2025 : 10 engins par jour.',
          sources: [s.esaSpaceEnv2026],
        },
        {
          value: '×10',
          label: 'de suie de fusées : +0,5 à 2 °C là-haut.',
          sources: [s.noaaRocketSoot2022],
        },
      ],
    },
    {
      kind: 'recap',
      color: 'theme',
      title: 'Espace, en 3 chiffres',
      figures: [
        {
          value: '1 000',
          label: 'activations de la Charte qui cartographie les sinistres',
          sources: [s.charter1000],
        },
        {
          value: '32 min',
          label: 'gagnées sur l’orbite d’un astéroïde dévié',
          sources: [s.nasaDart2022],
        },
        {
          value: '2030',
          label: 'l’échéance pour ne plus créer de débris',
          sources: [s.esaZeroDebris12],
        },
      ],
    },
  ],
}
