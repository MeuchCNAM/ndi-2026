/*
 * Every source the Climat wrap cites, opened and checked. Slides and projects
 * point at these objects (`sources: [s.wmoOzone2025]`), so a typo is a type
 * error rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
  canadaMontreal: {
    title: 'Protecting the ozone layer: Vienna Convention and Montreal Protocol',
    publisher: 'Gouvernement du Canada, Environnement et Changement climatique Canada',
    year: 2018,
    url: 'https://www.canada.ca/en/environment-climate-change/services/air-pollution/issues/ozone-layer/measures-protect/vienna-convention-montreal-protocol.html',
  },
  ozoneDecisionXxi1: {
    title:
      'Decision XXI/1: Status of ratification of the Vienna Convention, the Montreal Protocol and the London, Copenhagen, Montreal and Beijing amendments to the Montreal Protocol',
    publisher: 'PNUE, Secrétariat de l’ozone',
    year: 2009,
    url: 'https://ozone.unep.org/node/1612',
  },
  untcParis: {
    title: 'Paris Agreement (Chapter XXVII, 7.d), status',
    publisher: 'Nations unies, Collection des traités',
    year: 2026,
    url: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en',
  },
  unNewsGap2025: {
    title: 'New climate pledges do little to correct global warming projection, UN warns',
    publisher: 'ONU Info (rapport du PNUE sur l’écart des émissions 2025)',
    year: 2025,
    url: 'https://news.un.org/en/story/2025/11/1166255',
  },
  unNewsOzone2023: {
    title: 'Ozone layer recovery is on track, due to success of Montreal Protocol',
    publisher: 'ONU Info (évaluation scientifique PNUE, OMM, NOAA, NASA, Commission européenne)',
    year: 2023,
    url: 'https://news.un.org/en/story/2023/01/1132277',
  },
  wmoOzone2025: {
    title: 'Small and short-lived 2025 ozone hole confirms long-term recovery trend',
    publisher: 'Organisation météorologique mondiale',
    year: 2025,
    url: 'https://wmo.int/media/news/small-and-short-lived-2025-ozone-hole-confirms-long-term-recovery-trend',
  },
  ecProgress2026: {
    title:
      'EU Climate Action Progress Report 2026, Chapter 1: Climate action, advances and challenges',
    publisher: 'Commission européenne, DG Action pour le climat',
    year: 2026,
    url: 'https://climate.ec.europa.eu/areas-action/climate-strategies-targets/progress-climate-action/eu-climate-action-progress-report-2026/chapter-1-climate-action-advances-and-challenges_en',
  },
  wmoWorldMetDay2025: {
    title: 'WMO Secretary-General’s Statement on the occasion of World Meteorological Day 2025',
    publisher: 'Organisation météorologique mondiale',
    year: 2025,
    url: 'https://wmo.int/content/wmo-secretary-generals-statement-occasion-of-world-meteorological-day-2025',
  },
  wmoMhews2025: {
    title: 'Early warning systems reach new heights, but critical gaps jeopardize global progress',
    publisher: 'Organisation météorologique mondiale et UNDRR',
    year: 2025,
    url: 'https://wmo.int/news/media-centre/early-warning-systems-reach-new-heights-critical-gaps-jeopardize-global-progress',
  },
  unNewsEw2022: {
    title: 'UN weather agency to spearhead 5 year early warning plan, boosting climate action',
    publisher: 'ONU Info',
    year: 2022,
    url: 'https://news.un.org/en/story/2022/03/1114462',
  },
  wmoEwPlan2022: {
    title: 'Early Warnings for All Action Plan unveiled at COP27',
    publisher: 'Organisation météorologique mondiale',
    year: 2022,
    url: 'https://wmo.int/media/news/early-warnings-all-action-plan-unveiled-cop27',
  },
  wmoEw4All: {
    title: 'WMO and the Early Warnings for All Initiative',
    publisher: 'Organisation météorologique mondiale',
    year: 2026,
    url: 'https://wmo.int/activities/early-warnings-all/wmo-and-early-warnings-all-initiative',
  },
  ozoneKigali: {
    title:
      'The Kigali Amendment (2016): the amendment to the Montreal Protocol agreed by the Twenty-Eighth Meeting of the Parties',
    publisher: 'PNUE, Secrétariat de l’ozone',
    year: 2016,
    url: 'https://ozone.unep.org/treaties/montreal-protocol/amendments/kigali-amendment-2016-amendment-montreal-protocol-agreed',
  },
  ecClimateLaw: {
    title: 'European Climate Law',
    publisher: 'Commission européenne, DG Action pour le climat',
    year: 2026,
    url: 'https://climate.ec.europa.eu/areas-action/european-climate-law_en',
  },
  epClimateLaw2040: {
    title: 'Amendment of the EU Climate Law to introduce a 2040 climate target',
    publisher: 'Parlement européen, Legislative Train',
    year: 2026,
    url: 'https://www.europarl.europa.eu/legislative-train/theme-sustaining-our-quality-of-life-food-security-water-and-nature/file-2040-climate-target',
  },
  wmo2024Warmest: {
    title: 'WMO confirms 2024 as warmest year on record at about 1.55°C above pre-industrial level',
    publisher: 'Organisation météorologique mondiale',
    year: 2025,
    url: 'https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level',
  },
  wmoCo2Record2025: {
    title: 'Carbon dioxide levels increase by record amount to new highs in 2024',
    publisher: 'Organisation météorologique mondiale',
    year: 2025,
    url: 'https://wmo.int/news/media-centre/carbon-dioxide-levels-increase-record-amount-new-highs-2024',
  },
  haque2012: {
    title: 'Reduced death rates from cyclones in Bangladesh: what more needs to be done?',
    publisher: 'Haque et al., Bulletin of the World Health Organization 90(2)',
    year: 2012,
    url: 'https://doi.org/10.2471/BLT.11.088302',
  },
  cccProgress2025: {
    title: 'Progress in reducing emissions: 2025 report to Parliament',
    publisher: 'Climate Change Committee (Royaume-Uni)',
    year: 2025,
    url: 'https://www.theccc.org.uk/publication/progress-in-reducing-emissions-2025-report-to-parliament/',
  },
} satisfies Record<string, Source>
