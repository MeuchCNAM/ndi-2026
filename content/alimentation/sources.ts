/*
 * Every source the Alimentation wrap cites, opened and checked. Slides and
 * projects point at these objects (`sources: [s.faoSofi2026]`), so a typo is a
 * type error rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
  cimmytDtma: {
    title:
      'The Drought Tolerant Maize for Africa project: Six years of addressing African smallholder farmers’ needs',
    publisher: 'CIMMYT et IITA',
    year: 2013,
    url: 'https://dtma.cimmyt.org/about-background',
  },
  brazilLaw11947: {
    title: 'Lei nº 11.947, de 16 de junho de 2009',
    publisher: 'Presidência da República, Brésil',
    year: 2009,
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l11947.htm',
  },
  faoThirteenCountries2014: {
    title: 'Thirteen countries move closer to eradicating hunger',
    publisher: 'FAO',
    year: 2014,
    url: 'https://www.fao.org/newsroom/detail/Thirteen-countries-move-closer-to-eradicating-hunger/en',
  },
  faoBrasilMapa2025: {
    title: 'Brasil voltou a sair do Mapa da Fome',
    publisher: 'FAO Brasil',
    year: 2025,
    url: 'https://www.fao.org/brasil/news/detail/Brasil-voltou-a-sair-do-Mapa-da-Fome',
  },
  loiGarot2016: {
    title:
      'LOI n° 2016-138 du 11 février 2016 relative à la lutte contre le gaspillage alimentaire',
    publisher: 'Légifrance',
    year: 2016,
    url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000032036289',
  },
  loiAgec2020: {
    title:
      'LOI n° 2020-105 du 10 février 2020 relative à la lutte contre le gaspillage et à l’économie circulaire',
    publisher: 'Légifrance',
    year: 2020,
    url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000041553759',
  },
  singaporeCultivated2020: {
    title: 'Eat Just Inc. gets approval in Singapore for lab-grown chicken',
    publisher: 'Food Safety News',
    year: 2020,
    url: 'https://www.foodsafetynews.com/2020/12/eat-just-inc-gets-approval-in-singapore-for-lab-grown-chicken/',
  },
  faoSofi2023: {
    title:
      '122 million more people pushed into hunger since 2019 due to multiple crises, reveals UN report',
    publisher: 'FAO, FIDA, UNICEF, PAM et OMS',
    year: 2023,
    url: 'https://www.fao.org/newsroom/detail/122-million-more-people-pushed-into-hunger-since-2019-due-to-multiple-crises--reveals-un-report',
  },
  unepFoodWaste2024: {
    title: 'With 783 million people going hungry, a fifth of all food goes to waste',
    publisher: 'ONU Info, d’après le PNUE (Food Waste Index Report 2024)',
    year: 2024,
    url: 'https://news.un.org/en/story/2024/03/1148036',
  },
  faoGlobalAlliance2024: {
    title:
      'FAO urges all its Members and partners to join the Global Alliance against Hunger and Poverty',
    publisher: 'FAO',
    year: 2024,
    url: 'https://www.fao.org/newsroom/detail/fao-urges-all-its-members-and-partners-to-join-the-global-alliance-against-hunger-and-poverty/en',
  },
  globalAllianceSite: {
    title: 'Global Alliance against Hunger and Poverty',
    publisher: 'Alliance mondiale contre la faim et la pauvreté',
    year: 2026,
    url: 'https://globalallianceagainsthungerandpoverty.org/',
  },
  whoSchoolMeals2021: {
    title:
      'UN agencies back bold plan to ensure every child in need gets a regular healthy meal in school by 2030',
    publisher: 'OMS',
    year: 2021,
    url: 'https://www.who.int/news/item/16-11-2021-un-agencies-back-bold-plan-to-ensure-every-child-in-need-gets-a-regular-healthy-meal-in-school-by-2030',
  },
  wfpSchoolFeeding2025: {
    title:
      'WFP report finds 80 million more children now supported by national school meal programmes',
    publisher: 'PAM',
    year: 2025,
    url: 'https://www.wfp.org/news/wfp-report-finds-80-million-more-children-now-supported-national-school-meal-programmes',
  },
  faoSofi2026: {
    title:
      'UN report: Global hunger levels ease for third consecutive year as regional disparities persist',
    publisher: 'FAO, FIDA, UNICEF, PAM et OMS',
    year: 2026,
    url: 'https://www.fao.org/newsroom/detail/un-report--global-hunger-levels-ease-for-third-consecutive-year-as-regional-disparities-persist/en',
  },
} satisfies Record<string, Source>
