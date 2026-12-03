/*
 * Every source the Océans wrap cites, opened and checked. Slides and projects
 * point at these objects (`sources: [s.faoStocks2025]`), so a typo is a type
 * error rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
  noaaPapahanaumokuakea: {
    title: 'Celebrating 10 Years of Ocean Conservation',
    publisher: 'NOAA, National Ocean Service',
    year: 2016,
    url: 'https://oceanservice.noaa.gov/news/first-marine-monument',
  },
  iucnOceanNow2010: {
    title: 'Protect Planet Ocean Now',
    publisher: 'UICN',
    year: 2010,
    url: 'https://iucn.org/content/protect-planet-ocean-now',
  },
  iucnRossSea2016: {
    title:
      'Antarctic Ocean breakthrough: Ross Sea to become world’s largest marine protection area',
    publisher: 'UICN',
    year: 2016,
    url: 'https://iucn.org/news/marine-and-polar/201611/antarctic-ocean-breakthrough-ross-sea-become-worlds-largest-marine-protection-area',
  },
  unescoBelize2018: {
    title: 'Decision 42 COM 7A.43: Belize Barrier Reef Reserve System (Belize)',
    publisher: 'UNESCO, Comité du patrimoine mondial',
    year: 2018,
    url: 'https://whc.unesco.org/en/decisions/7216',
  },
  iucnBelize2018: {
    title: 'Second largest reef on Earth off ‘danger list’, following IUCN’s advice',
    publisher: 'UICN',
    year: 2018,
    url: 'https://iucn.org/news/iucn-42whc/201806/second-largest-reef-earth-%E2%80%98danger-list%E2%80%99-following-iucn%E2%80%99s-advice',
  },
  noaaCoral2026: {
    title: 'World’s Fourth Mass Coral Bleaching Event Likely Ended in 2025',
    publisher: 'NOAA, NESDIS',
    year: 2026,
    url: 'https://www.nesdis.noaa.gov/news/worlds-fourth-mass-coral-bleaching-event-likely-ended-2025',
  },
  iucnOcean10: {
    title: 'World reaches milestone for nature: 10% of ocean now officially protected',
    publisher: 'UICN et PNUE-WCMC',
    year: 2026,
    url: 'https://iucn.org/press-release/202604/world-reaches-milestone-nature-10-ocean-now-officially-protected',
  },
  iucnPpr2024: {
    title: 'World must act faster to protect 30% of the planet (Protected Planet Report 2024)',
    publisher: 'UICN et PNUE-WCMC',
    year: 2024,
    url: 'https://iucn.org/press-release/202410/world-must-act-faster-protect-30-planet-protected-and-conserved-areas-need',
  },
  cbdTarget3: {
    title: 'Kunming-Montreal Global Biodiversity Framework, Target 3',
    publisher: 'Convention sur la diversité biologique (ONU)',
    year: 2022,
    url: 'https://www.cbd.int/gbf/targets/3',
  },
  cbdDecision15_4: {
    title: 'Decision 15/4: Kunming-Montreal Global Biodiversity Framework',
    publisher: 'Convention sur la diversité biologique (ONU)',
    year: 2022,
    url: 'https://www.cbd.int/doc/decisions/cop-15/cop-15-dec-04-en.pdf',
  },
  zerbini2019: {
    title: 'Assessing the recovery of an Antarctic predator from historical exploitation',
    publisher: 'Zerbini et al., Royal Society Open Science 6(10)',
    year: 2019,
    url: 'https://doi.org/10.1098/rsos.190368',
  },
  iucnRedList2025: {
    title: 'Arctic seals threatened by climate change, birds decline globally – IUCN Red List',
    publisher: 'UICN',
    year: 2025,
    url: 'https://iucn.org/press-release/202510/arctic-seals-threatened-climate-change-birds-decline-globally-iucn-red-list',
  },
  faoStocks2025: {
    title: 'FAO releases the most detailed global assessment of marine fish stocks to date',
    publisher: 'FAO (ONU)',
    year: 2025,
    url: 'https://www.fao.org/newsroom/detail/fao-releases-the-most-detailed-global-assessment-of-marine-fish-stocks-to-date/en',
  },
  unBbnj: {
    title: 'BBNJ Agreement',
    publisher: 'Nations unies, Division des affaires maritimes et du droit de la mer',
    year: 2026,
    url: 'https://www.un.org/bbnjagreement/en',
  },
  unBbnjHistory: {
    title: 'BBNJ Agreement: history',
    publisher: 'Nations unies, Division des affaires maritimes et du droit de la mer',
    year: 2023,
    url: 'https://www.un.org/bbnjagreement/en/bbnj-agreement/history',
  },
  euBbnj2026: {
    title: 'High Seas Treaty enters into force: a milestone for ocean conservation',
    publisher: 'Commission européenne, DG MARE',
    year: 2026,
    url: 'https://oceans-and-fisheries.ec.europa.eu/news/high-seas-treaty-enters-force-milestone-ocean-conservation-2026-01-16_en',
  },
  wtoFish2025: {
    title: 'WTO Agreement on Fisheries Subsidies enters into force',
    publisher: 'Organisation mondiale du commerce',
    year: 2025,
    url: 'https://www.wto.org/english/news_e/news25_e/fish_15sep25_e.htm',
  },
  wtoFishTopic: {
    title: 'Fisheries subsidies',
    publisher: 'Organisation mondiale du commerce',
    year: 2025,
    url: 'https://www.wto.org/english/tratop_e/rulesneg_e/fish_e/fish_e.htm',
  },
  wtoMc14: {
    title: 'MC14 briefing note: fisheries subsidies',
    publisher: 'Organisation mondiale du commerce',
    year: 2026,
    url: 'https://www.wto.org/english/thewto_e/minist_e/mc14_e/briefing_notes_e/fisheriessubsidies_e.htm',
  },
  nzFsaAnalysis: {
    title: 'National Interest Analysis: WTO Agreement on Fisheries Subsidies',
    publisher: 'Ministère des Affaires étrangères et du Commerce de Nouvelle-Zélande',
    year: 2023,
    url: 'https://www.mfat.govt.nz/assets/Trade-General/Trade-policy/National-Interest-Analysis-WTO-Agreement-on-Fisheries-Subsidies.pdf',
  },
} satisfies Record<string, Source>
