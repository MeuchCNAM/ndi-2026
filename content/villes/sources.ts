/*
 * Every source the Villes wrap cites, opened and checked. Slides and projects
 * point at these objects (`sources: [s.airparif2024]`), so a typo is a type
 * error rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
  metroMedellinLineJ: {
    title: 'Line J',
    publisher: 'Metro de Medellín',
    year: 2026,
    url: 'https://metrodemedellin.gov.co/en/users/integrated-system/line-j',
  },
  marquesSeville2014: {
    title: 'Sevilla: A Successful Experience Of Bicycle Promotion In A Mediterranean Context',
    publisher: 'WIT Transactions on Ecology and the Environment, vol. 191',
    year: 2014,
    url: 'https://www.witpress.com/elibrary/wit-transactions-on-ecology-and-the-environment/191/29556',
  },
  marquesSeville2015: {
    title: 'How infrastructure can promote cycling in cities: Lessons from Seville',
    publisher: 'Research in Transportation Economics, vol. 53',
    year: 2015,
    url: 'https://ideas.repec.org/a/eee/retrec/v53y2015icp31-44.html',
  },
  airparif2024: {
    title: 'Bilan de la qualité de l’air en Île-de-France 2024 : résumé aux décideurs',
    publisher: 'Airparif',
    year: 2025,
    url: 'https://airparif.fr/sites/default/files/document_publication/Bilan%20QA%20IDF%202024%20-%20r%C3%A9sum%C3%A9%20v1.1.pdf',
  },
  glaInnerUlez2023: {
    title: 'Inner London Ultra Low Emission Zone – One Year Report',
    publisher: 'Greater London Authority',
    year: 2023,
    url: 'https://london.gov.uk/sites/default/files/2023-02/Inner%20London%20ULEZ%20One%20Year%20Report%20-%20final.pdf',
  },
  glaNo2Limits2025: {
    title: 'London meets legal limits for toxic NO2 pollution for first time',
    publisher: 'Greater London Authority',
    year: 2025,
    url: 'https://www.london.gov.uk/london-meets-legal-limits-toxic-no2-pollution-first-time-almost-200-years-earlier-predicted',
  },
  parisVelo2024: {
    title: 'Inédit : le vélo surpasse la voiture à Paris et en petite couronne (et de loin)',
    publisher: 'Ville de Paris, d’après l’Institut Paris Région',
    year: 2024,
    url: 'https://www.paris.fr/pages/inedit-le-velo-surpasse-la-voiture-a-paris-et-en-petite-couronne-et-de-loin-26832',
  },
  parisSeineInvitation2025: {
    title: 'Baignade dans la Seine : trois sites ouverts aux Parisiennes et aux Parisiens',
    publisher: 'Ville de Paris',
    year: 2025,
    url: 'https://cdn.paris.fr/presse/2025/07/02/45fdeca7ca274ff00ed6b4addb332c55.pdf',
  },
  parisSeine2025: {
    title: 'La Seine s’ouvre à la baignade',
    publisher: 'Ville de Paris',
    year: 2025,
    url: 'https://www.paris.fr/pages/se-baigner-dans-la-seine-en-2024-et-au-dela-6935',
  },
  ratpLigne14_2024: {
    title: 'La ligne 14 au rendez-vous des Jeux !',
    publisher: 'RATP, Société des grands projets, Île-de-France Mobilités, Groupe ADP',
    year: 2024,
    url: 'https://ratpgroup.com/api/media/VDEF-20240624_CP_PL14-OK-RATP-SGP-IDFM-ADP.pdf',
  },
  sgpConseil2026: {
    title: 'Conseil de surveillance du jeudi 25 juin 2026',
    publisher: 'Société des grands projets',
    year: 2026,
    url: 'https://echanges.dila.gouv.fr/OPENDATA/AMF/519/2026/06/FC519635275_20260630.pdf',
  },
  ecCities2022: {
    title:
      'Commission announces 100 cities participating in EU Mission for climate-neutral and smart cities by 2030',
    publisher: 'Commission européenne',
    year: 2022,
    url: 'https://smart-cities-marketplace.ec.europa.eu/news-and-events/news/2022/commission-announces-100-cities-participating-eu-mission-climate-neutral',
  },
  ecCities103: {
    title:
      'EU Cities Mission marks milestone: 103 cities now labelled on path towards climate neutrality',
    publisher: 'Commission européenne',
    year: 2025,
    url: 'https://research-and-innovation.ec.europa.eu/news/all-research-and-innovation-news/eu-cities-mission-marks-milestone-103-cities-now-labelled-path-towards-climate-neutrality-2025-10-15_en',
  },
  ecCitiesMission: {
    title: 'EU Mission: Climate-Neutral and Smart Cities',
    publisher: 'Commission européenne',
    year: 2026,
    url: 'https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-europe/eu-missions-horizon-europe/climate-neutral-and-smart-cities_en',
  },
  whoAir2024: {
    title: 'Ambient (outdoor) air pollution',
    publisher: 'Organisation mondiale de la santé',
    year: 2024,
    url: 'https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health',
  },
} satisfies Record<string, Source>
