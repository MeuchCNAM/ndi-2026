/*
 * The Santé wrap (D-010, #52), built like content/oceans/: slides here,
 * projects.ts, sources.ts, images.ts. 2006 → 2026 in year order (vaccines,
 * diseases pushed back to their last cases), then « Et maintenant ? », then
 * the projects by their next milestone. Every figure cites the source it was
 * checked in; content/content.test.ts fails otherwise.
 */
import type { Wrap } from '../types'

import { img } from './images'
import { cervicalCancerElimination, guineaWormEradication, polioEradication } from './projects'
import { s } from './sources'

export const sante: Wrap = {
  theme: 'sante',
  title: 'Santé : 2006 → 2046',
  projects: [polioEradication, guineaWormEradication, cervicalCancerElimination],
  slides: [
    {
      kind: 'year',
      color: 'theme',
      year: 2006,
      line: 'Santé : ce qu’on a réussi, année après année.',
    },
    {
      kind: 'text',
      color: 'coral',
      year: 2006,
      title: 'Un vaccin contre un cancer',
      body: '8 juin 2006 : les États-Unis autorisent le premier vaccin contre le papillomavirus, cause du cancer du col de l’utérus.',
      sources: [s.fdaGardasil2006],
    },
    {
      kind: 'photo',
      color: 'blue',
      year: 2014,
      image: img.polioIndia,
      line: 'L’Inde et toute l’Asie du Sud-Est sont certifiées sans polio : un quart de l’humanité.',
      sources: [s.whoSearoPolio2014],
    },
    {
      kind: 'figure',
      color: 'lime',
      year: 2015,
      value: '80',
      label:
        'cas confirmés de méningite A en Afrique en 2015, contre plus de 250 000 lors de l’épidémie de 1996.',
      detail:
        'Un vaccin conçu pour l’Afrique, le MenAfriVac, arrive au Burkina Faso fin 2010. Il coûte moins de 0,50 $ la dose. En 2016, plus de 235 millions d’enfants et de jeunes l’avaient reçu, et la méningite A avait disparu là où les campagnes étaient finies.',
      sources: [s.whoAfroMeningitis2016],
    },
    {
      kind: 'text',
      color: 'lavender',
      year: 2020,
      title: 'L’Afrique sans polio sauvage',
      body: '25 août 2020 : les 47 pays de la région Afrique de l’OMS sont certifiés, après quatre ans sans un cas.',
      sources: [s.whoAfricaPolio2020],
      link: { label: 'Site officiel', url: 'https://polioeradication.org/' },
    },
    {
      kind: 'figure',
      color: 'coral',
      year: 2021,
      value: '30 %',
      label:
        'de paludisme grave en moins chez les enfants vaccinés. L’OMS recommande le premier vaccin.',
      detail:
        'Recommandé le 6 octobre 2021, après des essais au Ghana, au Kenya et au Malawi : plus de 900 000 enfants vaccinés depuis 2019. Fin 2025, 24 pays vaccinaient leurs enfants contre le paludisme en routine.',
      sources: [s.whoMalariaVaccine2021, s.whoMalaria2025],
    },
    {
      kind: 'compare',
      color: 'blue',
      year: 2025,
      title: 'Sous traitement contre le VIH',
      past: {
        year: 2010,
        value: '7,6',
        label: 'millions de personnes',
        sources: [s.unaidsFactSheet2026],
      },
      now: {
        year: 2025,
        value: '32,1',
        label: 'millions de personnes',
        sources: [s.unaidsFactSheet2026],
      },
    },
    {
      kind: 'figure',
      color: 'lavender',
      year: 2025,
      value: '23 M',
      label: 'de morts évitées grâce aux vaccins soutenus par Gavi, de 2000 à 2025.',
      detail:
        'Plus de 1,3 milliard d’enfants vaccinés depuis 2000 dans les pays à faible revenu, avec l’aide de Gavi, l’Alliance du vaccin.',
      sources: [s.gaviProgress2025],
      link: { label: 'Site officiel', url: 'https://www.gavi.org/' },
    },
    {
      kind: 'photo',
      color: 'lime',
      year: 2025,
      image: img.guineaWormFilters,
      line: '10 cas de ver de Guinée dans le monde en 2025, contre 25 217 en 2006.',
      sources: [s.carterGuineaWorm2026, s.cdcGuineaWorm2007],
    },
    {
      kind: 'figure',
      color: 'lavender',
      year: 2026,
      value: '60 M',
      label: 'de vies sauvées par le vaccin contre la rougeole depuis 2000.',
      detail:
        'En 2025, la rougeole a tué environ 72 000 personnes : 91 % de moins qu’en 2000. Le chiffre de l’OMS, publié le 27 novembre 2026.',
      sources: [s.whoMeasles2026],
    },
    {
      kind: 'switch',
      color: 'blue',
      title: 'Et maintenant ?',
      body: '2026 → 2046 : ce qui se prépare. Trois chantiers, dans l’ordre du calendrier.',
    },
    { kind: 'project', color: 'lime', projectId: polioEradication.id },
    {
      kind: 'year',
      color: 'blue',
      year: 2030,
      line: 'L’échéance fixée pour en finir avec le ver de Guinée et freiner le cancer du col.',
    },
    { kind: 'project', color: 'lavender', projectId: guineaWormEradication.id },
    {
      kind: 'figure',
      color: 'lime',
      value: '194',
      label: 'pays engagés à éliminer un cancer, celui du col de l’utérus. Une première.',
      sources: [s.whoCervical2020],
    },
    { kind: 'project', color: 'blue', projectId: cervicalCancerElimination.id },
    {
      kind: 'remains',
      color: 'lavender',
      title: 'Ce qui reste à faire',
      items: [
        {
          value: '4,9 M',
          label: 'd’enfants morts avant 5 ans en 2024. Le recul ralentit depuis 2015.',
          sources: [s.whoChildMortality2026],
        },
        {
          value: '610 000',
          label: 'morts du paludisme en 2024, dont 95 % en Afrique, surtout des enfants.',
          sources: [s.whoMalaria2025],
        },
        {
          value: '29 M',
          label: 'd’enfants pas ou mal vaccinés contre la rougeole en 2025.',
          sources: [s.whoMeasles2026],
        },
      ],
    },
    {
      kind: 'recap',
      color: 'theme',
      title: 'Santé, en 3 chiffres',
      figures: [
        {
          value: '60 M',
          label: 'de vies sauvées par le vaccin contre la rougeole depuis 2000',
          sources: [s.whoMeasles2026],
        },
        {
          value: '32,1 M',
          label: 'de personnes sous traitement contre le VIH',
          sources: [s.unaidsFactSheet2026],
        },
        { value: '10', label: 'cas de ver de Guinée en 2025', sources: [s.carterGuineaWorm2026] },
      ],
    },
  ],
}
