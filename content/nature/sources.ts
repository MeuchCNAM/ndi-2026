/*
 * Every source the Nature wrap cites, opened and checked. Slides and projects
 * point at these objects (`sources: [s.fra2025]`), so a typo is a type error
 * rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
  iucnPanda2016: {
    title: 'Four out of six great apes one step away from extinction – IUCN Red List',
    publisher: 'UICN',
    year: 2016,
    url: 'https://www.iucn.org/news/species/201609/four-out-six-great-apes-one-step-away-extinction-%E2%80%93-iucn-red-list',
  },
  iucnGorilla2018: {
    title: 'Fin Whale, Mountain Gorilla recovering thanks to conservation action – IUCN Red List',
    publisher: 'UICN',
    year: 2018,
    url: 'https://iucn.org/news/species/201811/fin-whale-mountain-gorilla-recovering-thanks-conservation-action-iucn-red-list',
  },
  iucnBison2020: {
    title: 'European bison recovering, 31 species declared Extinct – IUCN Red List',
    publisher: 'UICN',
    year: 2020,
    url: 'https://iucn.org/news/species/202012/european-bison-recovering-31-species-declared-extinct-iucn-red-list',
  },
  cbdDecision15_4: {
    title: 'Decision 15/4: Kunming-Montreal Global Biodiversity Framework',
    publisher: 'Convention sur la diversité biologique (ONU)',
    year: 2022,
    url: 'https://www.cbd.int/doc/decisions/cop-15/cop-15-dec-04-en.pdf',
  },
  iucnLynx2024: {
    title: 'Iberian lynx rebounding thanks to conservation action – IUCN Red List',
    publisher: 'UICN',
    year: 2024,
    url: 'https://www.iucn.org/press-release/202406/iberian-lynx-rebounding-thanks-conservation-action-iucn-red-list',
  },
  ppr2012: {
    title: 'Protected Planet Report 2012',
    publisher: 'UICN et PNUE-WCMC',
    year: 2012,
    url: 'https://iucn.org/node/13044',
  },
  ppr2024: {
    title:
      'World must act faster to protect 30% of the planet: protected and conserved areas need to double on land and triple at sea by 2030',
    publisher: 'UICN et PNUE-WCMC',
    year: 2024,
    url: 'https://iucn.org/press-release/202410/world-must-act-faster-protect-30-planet-protected-and-conserved-areas-need',
  },
  fra2025: {
    title: 'Global deforestation slows, but forests remain under pressure, FAO report shows',
    publisher: 'FAO (ONU)',
    year: 2025,
    url: 'https://www.fao.org/newsroom/detail/global-deforestation-slows--but-forests-remain-under-pressure--fao-report-shows/en',
  },
  lpr2024: {
    title:
      '‘Catastrophic’ 73% decline in the average size of wildlife populations globally in just 50 years: WWF’s Living Planet Report',
    publisher: 'WWF-Canada (Living Planet Report 2024, WWF et ZSL)',
    year: 2024,
    url: 'https://wwf.ca/media-releases/lpr-2024/',
  },
  ecNatureRestoration: {
    title: 'Nature restoration regulation',
    publisher: 'Commission européenne, DG Environnement',
    year: 2026,
    url: 'https://environment.ec.europa.eu/topics/nature-and-biodiversity/nature-restoration-regulation_en',
  },
  ecNationalPlans2026: {
    title: 'EU countries submit draft plans on restoring nature',
    publisher: 'Commission européenne, DG Environnement',
    year: 2026,
    url: 'https://environment.ec.europa.eu/news/eu-countries-submit-draft-plans-restoring-nature-2026-09-01_en',
  },
  iucnBonn2011: {
    title: 'Leaders define pathway to restoring 150 million hectares of lost forests',
    publisher: 'UICN',
    year: 2011,
    url: 'https://iucn.org/node/12728',
  },
  iucnBonn2017: {
    title:
      'Bonn Challenge crosses the 150 million hectare milestone with pledges from Pakistan, Bangladesh, Mongolia and Sri Lanka',
    publisher: 'UICN',
    year: 2017,
    url: 'https://iucn.org/node/15485',
  },
  bonnChallenge: {
    title: 'About the Challenge',
    publisher: 'Bonn Challenge (UICN et gouvernement allemand)',
    year: 2026,
    url: 'https://www.bonnchallenge.org/about',
  },
  unccdGgw: {
    title: 'Great Green Wall Initiative',
    publisher: 'Convention des Nations unies sur la lutte contre la désertification',
    year: 2026,
    url: 'https://www.unccd.int/our-work/ggwi',
  },
  unccdGgwAccelerator: {
    title: 'Great Green Wall Accelerator',
    publisher: 'Convention des Nations unies sur la lutte contre la désertification',
    year: 2021,
    url: 'https://www.unccd.int/our-work/ggwi/great-green-wall-accelerator',
  },
} satisfies Record<string, Source>
