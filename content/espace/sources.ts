/*
 * Every source the Espace wrap cites, opened and checked. Slides and projects
 * point at these objects (`sources: [s.nasaDart2022]`), so a typo is a type
 * error rather than a broken link. Titles stay in their own language.
 */
import type { Source } from '../types'

export const s = {
  nasaLandsat15Years: {
    title: 'Fifteen Years of Open Data Allows Advancements in Landsat Use and Research',
    publisher: 'NASA Science',
    year: 2023,
    url: 'https://science.nasa.gov/missions/landsat/fifteen-years-of-open-data-allows-advancements-in-landsat-use-and-research/',
  },
  esaSentinel1a2014: {
    title: 'Europe lofts first Copernicus environmental satellite',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2014,
    url: 'https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-1/Europe_lofts_first_Copernicus_environmental_satellite',
  },
  planetaryFalcon2015: {
    title: 'SpaceX Falcon 9 Returns to Flight, Sticks Landing at Cape Canaveral',
    publisher: 'The Planetary Society',
    year: 2015,
    url: 'https://www.planetary.org/articles/20151221-spacex-rtf-sticks-landing',
  },
  esaWebb2021: {
    title: 'Webb liftoff on Ariane 5 to unlock secrets of the Universe',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2021,
    url: 'https://esa.int/Science_Exploration/Space_Science/Webb/Webb_liftoff_on_Ariane_5_to_unlock_secrets_of_the_Universe',
  },
  nasaDart2022: {
    title: 'NASA Confirms DART Mission Impact Changed Asteroid’s Motion in Space',
    publisher: 'NASA',
    year: 2022,
    url: 'https://www.nasa.gov/news-release/nasa-confirms-dart-mission-impact-changed-asteroids-motion-in-space/',
  },
  charter1000: {
    title: '1,000 activations for the International Charter',
    publisher: 'Charte internationale « Espace et catastrophes majeures »',
    year: 2025,
    url: 'https://disasterscharter.org/news/1000-activations-for-the-international-charter',
  },
  nasaArtemisRecord2026: {
    title: 'NASA’s Artemis II Crew Eclipses Record for Farthest Human Spaceflight',
    publisher: 'NASA',
    year: 2026,
    url: 'https://www.nasa.gov/news-release/nasas-artemis-ii-crew-eclipses-record-for-farthest-human-spaceflight',
  },
  esaHeraArrival2026: {
    title: 'Hera spacecraft in ‘rectangular orbit’ around target asteroids',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2026,
    url: 'https://www.esa.int/articles/hera-spacecraft-in-rectangular-orbit-around-target-asteroids',
  },
  dlrHera2026: {
    title: 'Asteroid defence: Hera spacecraft reaches its destination',
    publisher: 'Centre aérospatial allemand (DLR)',
    year: 2026,
    url: 'https://www.dlr.de/en/latest/news/2026/asteroid-defence-hera-spacecraft-reaches-its-destination',
  },
  esaCo2mMission: {
    title: 'CO2M',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2026,
    url: 'https://sup.apex.esa.int/missions/co2m',
  },
  esaCo2mContract2022: {
    title: 'Full steam ahead for carbon dioxide monitoring mission',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2022,
    url: 'https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Full_steam_ahead_for_carbon_dioxide_monitoring_mission',
  },
  esaCo2mSpectrometers2026: {
    title: 'CO2M spectrometers in the cleanroom',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2026,
    url: 'https://www.esa.int/ESA_Multimedia/Images/2026/06/CO2M_spectrometers_in_the_cleanroom',
  },
  esaRamses: {
    title: 'Ramses: ESA’s mission to asteroid Apophis',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2025,
    url: 'https://www.esa.int/Space_Safety/Planetary_Defence/Ramses_ESA_s_mission_to_asteroid_Apophis',
  },
  esaMinisterial2025: {
    title: 'ESA Member States commit to largest contributions at Ministerial',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2025,
    url: 'https://www.esa.int/Newsroom/Press_Releases/ESA_Member_States_commit_to_largest_contributions_at_Ministerial',
  },
  esaSpaceSafety2025: {
    title: 'Boost in funding expands Space Safety programme',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2025,
    url: 'https://www.esa.int/Space_Safety/Boost_in_funding_expands_Space_Safety_programme',
  },
  esaZeroDebrisLive2023: {
    title: 'World-first Zero Debris Charter goes live',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2023,
    url: 'https://www.esa.int/articles/world-first-zero-debris-charter-goes-live',
  },
  esaZeroDebris12: {
    title: 'Twelve countries sign the Zero Debris Charter',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2024,
    url: 'https://www.esa.int/Space_Safety/Space_Debris/Twelve_countries_sign_the_Zero_Debris_Charter',
  },
  esaZeroDebris200: {
    title: 'Zero Debris Charter Signature Ceremony @ Space Tech Expo 2025',
    publisher: 'Agence spatiale européenne (ESA), Space Safety Community',
    year: 2025,
    url: 'https://blogs.esa.int/spacesafety-community/?p=1027',
  },
  esaSpaceEnv2025: {
    title: 'ESA Space Environment Report 2025',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2025,
    url: 'https://www.esa.int/Space_Safety/Space_Debris/ESA_Space_Environment_Report_2025',
  },
  esaSpaceEnv2026: {
    title: 'ESA Space Environment Report 2026',
    publisher: 'Agence spatiale européenne (ESA)',
    year: 2026,
    url: 'https://www.esa.int/Space_Safety/Space_Debris/ESA_Space_Environment_Report_2026',
  },
  noaaRocketSoot2022: {
    title:
      'Rocket soot could alter the stratosphere and ozone layer (Maloney et al., JGR Atmospheres)',
    publisher: 'NOAA, Chemical Sciences Laboratory',
    year: 2022,
    url: 'https://csl.noaa.gov/news/2022/352_0621.html',
  },
} satisfies Record<string, Source>
