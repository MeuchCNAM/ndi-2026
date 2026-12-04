/*
 * Every source the Santé wrap cites, opened and checked. Slides and projects
 * point at these objects (`sources: [s.whoMeasles2026]`), so a typo is a type
 * error rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
  fdaGardasil2006: {
    title: 'FDA Licenses New Vaccine for Prevention of Cervical Cancer (communiqué reproduit)',
    publisher: 'FDA, reproduit par Immunize.org (IZ Express n° 604)',
    year: 2006,
    url: 'https://www.immunize.org/news/iz-express/issue/604/',
  },
  cdcGuineaWorm2007: {
    title: 'Progress Toward Global Eradication of Dracunculiasis, January 2005–May 2007',
    publisher: 'CDC, Morbidity and Mortality Weekly Report 56(32)',
    year: 2007,
    url: 'https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5632a1.htm',
  },
  whoSearoPolio2014: {
    title: 'WHO South-East Asia Region certified polio-free',
    publisher: 'OMS, bureau régional de l’Asie du Sud-Est',
    year: 2014,
    url: 'https://www.who.int/southeastasia/news/detail/27-03-2014-who-south-east-asia-region-certified-polio-free',
  },
  whoAfroMeningitis2016: {
    title:
      'Meningitis A nearly eliminated in Africa through vaccination, reaching more than 235 million people',
    publisher: 'OMS, bureau régional de l’Afrique',
    year: 2016,
    url: 'https://www.afro.who.int/fr/node/6952',
  },
  whoAfricaPolio2020: {
    title:
      'Global Polio Eradication Initiative applauds WHO African region for wild polio-free certification',
    publisher: 'OMS',
    year: 2020,
    url: 'https://www.who.int/news/item/25-08-2020-global-polio-eradication-initiative-applauds-who-african-region-for-wild-polio-free-certification',
  },
  whoNtdRoadmap2020: {
    title:
      'Neglected tropical diseases: World Health Assembly endorses bold new road map targets for 2030',
    publisher: 'OMS',
    year: 2020,
    url: 'https://www.who.int/news/item/12-11-2020-neglected-tropical-diseases-world-health-assembly-endorses-bold-new-road-map-targets-for-2030',
  },
  whoNtdTargets: {
    title: 'The road map targets for 2030',
    publisher: 'OMS, maladies tropicales négligées',
    year: 2021,
    url: 'https://www.who.int/teams/control-of-neglected-tropical-diseases/ending-ntds-together-towards-2030/targets',
  },
  whoCervical2020: {
    title: 'A cervical cancer-free future: first-ever global commitment to eliminate a cancer',
    publisher: 'OMS',
    year: 2020,
    url: 'https://www.who.int/news/item/17-11-2020-a-cervical-cancer-free-future-first-ever-global-commitment-to-eliminate-a-cancer',
  },
  whoCervicalInitiative: {
    title: 'Cervical Cancer Elimination Initiative',
    publisher: 'OMS',
    year: 2024,
    url: 'https://www.who.int/initiatives/cervical-cancer-elimination-initiative',
  },
  whoMalariaVaccine2021: {
    title: 'WHO recommends groundbreaking malaria vaccine for children at risk',
    publisher: 'OMS',
    year: 2021,
    url: 'https://www.who.int/news/item/06-10-2021-who-recommends-groundbreaking-malaria-vaccine-for-children-at-risk',
  },
  whoHpvOneDose2022: {
    title:
      'One-dose Human Papillomavirus (HPV) vaccine offers solid protection against cervical cancer',
    publisher: 'OMS',
    year: 2022,
    url: 'https://www.who.int/news/item/11-04-2022-one-dose-human-papillomavirus-(hpv)-vaccine-offers-solid-protection-against-cervical-cancer',
  },
  gpeiExtension2024: {
    title:
      'GPEI Announces Strategy Extension and Revised Budget to Protect All Children from Polio',
    publisher: 'Initiative mondiale pour l’éradication de la poliomyélite (GPEI)',
    year: 2024,
    url: 'https://polioeradication.org/news/gpei-announces-strategy-extension-and-revised-budget-to-protect-all-children-from-polio/',
  },
  whoMalaria2025: {
    title:
      'New tools saved a million lives from malaria last year, but progress under threat as drug resistance rises',
    publisher: 'OMS',
    year: 2025,
    url: 'https://www.who.int/news/item/04-12-2025-new-tools-saved-a-million-lives-from-malaria-last-year-but-progress-under-threat-as-drug-resistance-rises',
  },
  carterGuineaWorm2026: {
    title: 'Guinea Worm Disease Reaches All-Time Low: Only 10 Human Cases Reported in 2025',
    publisher: 'The Carter Center',
    year: 2026,
    url: 'https://www.cartercenter.org/?p=22014',
  },
  whoChildMortality2026: {
    title: 'Progress in reducing child deaths slows as 4.9 million children die before age five',
    publisher: 'OMS, UNICEF et UN IGME',
    year: 2026,
    url: 'https://www.who.int/news/item/18-03-2026-progress-in-reducing-child-deaths-slows-as-4.9-million-children-die-before-age-five',
  },
  unaidsFactSheet2026: {
    title: 'Global HIV & AIDS statistics — Fact sheet',
    publisher: 'ONUSIDA',
    year: 2026,
    url: 'https://www.unaids.org/en/resources/fact-sheet',
  },
  gaviProgress2025: {
    title: 'Gavi progress report 2025',
    publisher: 'Gavi, l’Alliance du vaccin',
    year: 2026,
    url: 'https://gavi.org/progress-report',
  },
  whoMeasles2026: {
    title: 'Historic low in measles deaths, but immunization gaps threaten progress',
    publisher: 'OMS',
    year: 2026,
    url: 'https://www.who.int/news/item/27-11-2026-historic-low-in-measles-deaths--but-immunization-gaps-threaten-progress',
  },
} satisfies Record<string, Source>
