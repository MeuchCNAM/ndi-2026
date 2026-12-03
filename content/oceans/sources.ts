/*
 * Every source the Océans wrap cites, opened and checked. Slides and projects
 * point at these objects (`sources: [s.faoStocks2025]`), so a typo is a type
 * error rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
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
  cbdAichi11: {
    title: 'Aichi Biodiversity Target 11: technical rationale',
    publisher: 'Convention sur la diversité biologique (ONU)',
    year: 2010,
    url: 'https://www.cbd.int/sp/targets/rationale/target-11',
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
