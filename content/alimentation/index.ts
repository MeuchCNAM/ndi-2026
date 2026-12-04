/*
 * The Alimentation wrap (D-010, #52), built like content/oceans/: slides here,
 * projects.ts, sources.ts, images.ts. 2006 → 2026 in year order (seeds, school
 * meals, laws against waste, hunger falling again), then « Et maintenant ? »,
 * then the projects by their next milestone. Fisheries are left to Océans.
 * Every figure cites the source it was checked in; content/content.test.ts
 * fails otherwise.
 */
import type { Wrap } from '../types'

import { img } from './images'
import { antiWasteFrance, globalAlliance, schoolMeals } from './projects'
import { s } from './sources'

export const alimentation: Wrap = {
  theme: 'alimentation',
  title: 'Alimentation : 2006 → 2046',
  projects: [schoolMeals, antiWasteFrance, globalAlliance],
  slides: [
    {
      kind: 'year',
      color: 'theme',
      year: 2006,
      line: 'Alimentation : ce qu’on a réussi, année après année.',
    },
    {
      kind: 'photo',
      color: 'lime',
      year: 2006,
      image: img.maizeFarmer,
      line: 'Des maïs qui tiennent la sécheresse, pour 13 pays d’Afrique : 20 à 30 % de récolte en plus.',
      sources: [s.cimmytDtma],
      link: { label: 'Site officiel', url: 'https://dtma.cimmyt.org/' },
    },
    {
      kind: 'text',
      color: 'coral',
      year: 2009,
      title: 'Les cantines achètent aux fermes',
      body: '16 juin 2009 : au Brésil, la loi oblige les cantines scolaires à acheter au moins 30 % de leurs aliments aux fermes familiales.',
      sources: [s.brazilLaw11947],
      link: {
        label: 'Site officiel',
        url: 'https://www.gov.br/fnde/pt-br/acesso-a-informacao/acoes-e-programas/programas/pnae',
      },
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2014,
      image: img.schoolLunch,
      line: 'Le Brésil sort de la Carte de la faim de l’ONU. Son programme Faim zéro a mis la faim au cœur de sa politique.',
      sources: [s.faoBrasilMapa2025, s.faoThirteenCountries2014],
    },
    {
      kind: 'text',
      color: 'lavender',
      year: 2016,
      title: 'Interdit de gâcher les invendus',
      body: '11 février 2016 : en France, un supermarché ne peut plus rendre immangeable ce qui est encore bon. Les grands doivent proposer leurs invendus aux associations.',
      sources: [s.loiGarot2016],
      link: {
        label: 'Le texte de loi',
        url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000032036289',
      },
    },
    {
      kind: 'figure',
      color: 'lime',
      year: 2020,
      value: '1ᵉʳ pays',
      label: 'à autoriser une viande cultivée : Singapour, le 2 décembre 2020.',
      detail:
        'Du poulet produit à partir de cellules animales, autorisé à la vente par l’agence alimentaire de Singapour. Une première mondiale, selon l’entreprise Eat Just.',
      sources: [s.singaporeCultivated2020],
    },
    {
      kind: 'photo',
      color: 'coral',
      year: 2025,
      image: img.familyFarmBananas,
      line: 'Le Brésil sort à nouveau de la Carte de la faim : moins de 2,5 % de sa population sous-alimentée.',
      sources: [s.faoBrasilMapa2025],
    },
    {
      kind: 'figure',
      color: 'blue',
      year: 2025,
      value: '466 M',
      label: 'd’enfants reçoivent un repas à l’école. Près de 80 millions de plus qu’en 2020.',
      detail:
        'Des programmes menés par les États eux-mêmes. En Afrique, 20 millions d’enfants de plus mangent à l’école. Les chiffres du Programme alimentaire mondial, publiés en septembre 2025.',
      sources: [s.wfpSchoolFeeding2025],
      link: { label: 'Site officiel', url: 'https://www.wfp.org/school-meals' },
    },
    {
      kind: 'compare',
      color: 'lavender',
      title: 'La faim recule pour la 3ᵉ année',
      past: {
        year: 2022,
        value: '8,6 %',
        label: 'de l’humanité a faim',
        sources: [s.faoSofi2026],
      },
      now: {
        year: 2025,
        value: '7,8 %',
        label: 'de l’humanité a faim',
        sources: [s.faoSofi2026],
      },
    },
    {
      kind: 'switch',
      color: 'theme',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Trois chantiers, dans l’ordre du calendrier.',
    },
    { kind: 'project', color: 'lime', projectId: schoolMeals.id },
    {
      kind: 'figure',
      color: 'coral',
      value: '1,05 Md',
      label:
        'de tonnes de nourriture gaspillées en 2022 : 19 % de ce qui arrive aux consommateurs.',
      detail: 'Les foyers en jettent 60 %. L’ONU vise moitié moins de gaspillage d’ici 2030.',
      sources: [s.unepFoodWaste2024],
    },
    { kind: 'project', color: 'blue', projectId: antiWasteFrance.id },
    {
      kind: 'year',
      color: 'lavender',
      year: 2030,
      line: 'L’échéance que le monde s’est fixée pour en finir avec la faim.',
    },
    { kind: 'project', color: 'lime', projectId: globalAlliance.id },
    {
      kind: 'remains',
      color: 'coral',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '+122 M',
          label:
            'de personnes avaient faim en 2022 par rapport à 2019. La baisse n’a repris qu’après.',
          sources: [s.faoSofi2023],
        },
        {
          value: '645 M',
          label: 'de personnes ont encore faim en 2025, dont 309 millions en Afrique.',
          sources: [s.faoSofi2026],
        },
        {
          value: '150 M',
          label: 'd’enfants de moins de 5 ans ont un retard de croissance.',
          sources: [s.faoSofi2026],
        },
      ],
    },
    {
      kind: 'recap',
      color: 'theme',
      title: 'Alimentation, en 3 chiffres',
      figures: [
        {
          value: '466 M',
          label: 'd’enfants nourris à l’école',
          sources: [s.wfpSchoolFeeding2025],
        },
        {
          value: '7,8 %',
          label: 'de l’humanité a faim en 2025, contre 8,6 % en 2022',
          sources: [s.faoSofi2026],
        },
        {
          value: '20 à 30 %',
          label: 'de maïs en plus sous la sécheresse',
          sources: [s.cimmytDtma],
        },
      ],
    },
  ],
}
