/*
 * Every source the Énergie wrap cites, opened and checked. Slides and projects
 * point at these objects (`sources: [s.ember2026]`), so a typo is a type
 * error rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
  iterAgreement: {
    title: '10 years ago: the agreement that established ITER',
    publisher: 'ITER Organization',
    year: 2016,
    url: 'https://iter.org/node/16473',
  },
  iterBaseline2024: {
    title: 'Baseline press conference summary',
    publisher: 'ITER Organization',
    year: 2024,
    url: 'https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf',
  },
  unGoal7: {
    title: 'Goal 7: Ensure access to affordable, reliable, sustainable and modern energy for all',
    publisher: 'Nations unies',
    year: 2015,
    url: 'https://sdgs.un.org/goals/goal7',
  },
  ieaSolarRoadAhead2019: {
    title: 'Solar Energy: Mapping the Road Ahead',
    publisher: 'Agence internationale de l’énergie et Alliance solaire internationale',
    year: 2019,
    url: 'https://www.iea.org/reports/solar-energy-mapping-the-road-ahead',
  },
  wbAccess2023: {
    title: 'Basic Energy Access Lags Amid Renewable Opportunities, New Report Shows',
    publisher: 'Banque mondiale (Tracking SDG7 2023)',
    year: 2023,
    url: 'https://www.worldbank.org/en/news/press-release/2023/06/06/basic-energy-access-lags-amid-renewable-opportunities-new-report-shows',
  },
  wbAccess2025: {
    title:
      'Energy Access Has Improved, Yet International Financial Support Still Needed to Boost Progress and Address Disparities',
    publisher: 'Banque mondiale (Tracking SDG7 2025)',
    year: 2025,
    url: 'https://www.worldbank.org/en/news/press-release/2025/06/25/energy-access-has-improved-yet-international-financial-support-still-needed-to-boost-progress-and-address-disparities',
  },
  govUkCoal2024: {
    title: 'New coal mining licences will be banned',
    publisher: 'Gouvernement du Royaume-Uni',
    year: 2024,
    url: 'https://www.gov.uk/government/news/new-coal-mining-licences-will-be-banned',
  },
  govUkCop31: {
    title: 'COP31: what it is and the UK’s priorities',
    publisher: 'Gouvernement du Royaume-Uni',
    year: 2026,
    url: 'https://www.gov.uk/government/news/cop31-what-it-is-and-the-uks-priorities',
  },
  ember2026: {
    title: 'Global Electricity Review 2026',
    publisher: 'Ember',
    year: 2026,
    url: 'https://ember-energy.org/latest-insights/global-electricity-review-2026/',
  },
  ieaInvestment2025: {
    title: 'World Energy Investment 2025: Executive summary',
    publisher: 'Agence internationale de l’énergie',
    year: 2025,
    url: 'https://www.iea.org/reports/world-energy-investment-2025/executive-summary',
  },
  unNewsCop28: {
    title:
      'COP28 ends with call to ‘transition away’ from fossil fuels; UN’s Guterres says phaseout is inevitable',
    publisher: 'ONU Info',
    year: 2023,
    url: 'https://news.un.org/en/story/2023/12/1144742',
  },
  emberTripling2025: {
    title:
      'Renewable additions in 2025 are once again expected to surge, putting tripling within reach',
    publisher: 'Ember',
    year: 2025,
    url: 'https://ember-energy.org/latest-insights/renewable-additions-in-2025-are-once-again-expected-to-surge-putting-tripling-within-reach/tracking-progress-towards-a-global-tripling-of-ren/',
  },
  ieaTripling2025: {
    title: 'COP28 Tripling Renewable Capacity Pledge 2025: Update',
    publisher: 'Agence internationale de l’énergie',
    year: 2025,
    url: 'https://www.iea.org/reports/cop28-tripling-renewable-capacity-pledge-2025-update/key-findings',
  },
  wbMission300Summit: {
    title:
      'Heads of State Commit to Concrete Plans to Transform Africa’s Energy Sector with Strong Backing from Global Partners',
    publisher: 'Banque mondiale',
    year: 2025,
    url: 'https://www.worldbank.org/en/news/press-release/2025/01/28/heads-of-state-commit-to-concrete-plans-to-transform-africa-s-energy-sector-with-strong-backing-from-global-partners',
  },
  wbMission300Progress: {
    title:
      'Under Mission 300, a New Way of Doing Business Connects Over 50 Million People to Electricity Across Africa',
    publisher: 'Banque mondiale et Banque africaine de développement',
    year: 2026,
    url: 'https://www.worldbank.org/en/news/press-release/2026/06/16/under-mission-300-a-new-way-of-doing-business-connects-over-50-million-people-to-electricity-across-africa',
  },
  wbMission300: {
    title: 'Mission 300: Overview',
    publisher: 'Banque mondiale',
    year: 2026,
    url: 'https://www.worldbank.org/en/programs/energizing-africa/overview',
  },
} satisfies Record<string, Source>
