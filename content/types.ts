/*
 * The shape of every wrap (D-010). The player, home, Mon musée and the eight
 * theme files all read these types: change them only with every consumer.
 *
 * A wrap tells time (#52): its first half runs 2006 → today, one dated win
 * after another (`year`), then « Et maintenant ? », then the projects in the
 * order of their next milestone. Photographs (`Image`, D-017) and official
 * links (`Link`) are optional, and always carry their credit or https URL.
 *
 * Content is plain data: no JSX, no class names, no colours. Where a slide
 * needs a look, it stores a key (`color: 'coral'`) that the player maps to
 * the design tokens of app/globals.css.
 *
 * Only what other files import is exported (fallow); reach the rest through
 * them: `Slide['color']`, `Project['milestones'][number]`. Export one the day
 * a file needs it by name.
 */

/** The eight themes, in the order the app shows them. */
export type ThemeId =
  | 'oceans'
  | 'energie'
  | 'sante'
  | 'nature'
  | 'climat'
  | 'espace'
  | 'alimentation'
  | 'villes'

export interface Theme {
  id: ThemeId
  /** Display name, in French with its accents: « Océans ». */
  name: string
  /** One emoji, shown on chips and cards. */
  emoji: string
  // No colour here: a theme's colour is the token `--theme-<id>` (D-011).
}

/**
 * Where a figure comes from. Every figure, project and milestone cites at
 * least one, and the editorial test fails otherwise.
 */
export interface Source {
  /** The document's own title, in its own language. */
  title: string
  /** Who published it: an institution, a journal, a programme. */
  publisher: string
  year: number
  /** The page you opened to check the figure (https). */
  url: string
}

/**
 * A slide's flat background (D-011): one of the palette colours, or `theme`
 * for the wrap's own theme colour. Change it on every slide.
 */
type SlideColor = 'theme' | 'coral' | 'blue' | 'lime' | 'lavender'

/** A figure with its sources: on figure slides, "what remains" and the recap. */
export interface Figure {
  /** As shown, huge: « 93 % », « 2/3 », « 2023 ». French typography. */
  value: string
  /** One short sentence that makes the value mean something. */
  label: string
  sources: Source[]
}

/**
 * A photograph (D-017): a real one, of the real subject, under an open
 * licence, stored in `public/img/<theme>/` (WebP or AVIF, at most 1200px on
 * its long side and 200 KB). Its credit is shown on the slide in small print.
 */
export interface Image {
  /** The path under `public/`: `/img/oceans/tortue-verte-kona.webp`. */
  src: `/img/${ThemeId}/${string}`
  /** What the photograph shows, written for its meaning, in French. */
  alt: string
  /** The author as the file page names them: « Brocken Inaglory ». */
  credit: string
  /** As the file page states it: « CC BY-SA 3.0 », « Domaine public ». */
  licence: string
  /** The file's own page, where the licence was checked (https). */
  sourceUrl: string
  /** Where the subject is, so a tall crop keeps it (`center` if unset). */
  focus?: 'left' | 'center' | 'right'
}

/** The official page of a success or a project: « Site officiel ↗ » (https). */
export interface Link {
  /** What it opens, short: « Site officiel ». */
  label: string
  url: string
}

/** One side of a `compare` slide: a sourced value at a year. */
interface Dated extends Figure {
  year: number
}

/**
 * The slides of a wrap, by `kind`. The player has one renderer per kind.
 * `year`: the year a slide of the first half (2006 → today) tells about; that
 * half runs in year order, and every slide of it carries one (the test checks).
 */
export type Slide = { color: SlideColor } & (
  | ({ kind: 'figure'; year?: number; detail?: string; link?: Link } & Figure)
  | { kind: 'text'; year?: number; title: string; body?: string; sources?: Source[]; link?: Link }
  | { kind: 'photo'; year: number; image: Image; line: string; sources: Source[]; link?: Link }
  | { kind: 'compare'; year?: number; title: string; past: Dated; now: Dated }
  | { kind: 'year'; year: number; line?: string }
  | { kind: 'switch'; title: string; body: string }
  | { kind: 'project'; projectId: string }
  | { kind: 'remains'; title: string; items: Figure[] }
  | { kind: 'recap'; title: string; figures: [Figure, Figure, Figure] }
)
// `figure`: the huge value. `detail`, if any, is the "En savoir plus" panel
//   (a few sentences of context; the panel lists `sources` under it).
// `text`: a title card, or a sentence without a figure. If it states a fact,
//   it cites `sources` like a figure.
// `photo`: a full-bleed photograph, its year and one line on a solid band,
//   the credit in small print. The line states a fact, so it cites `sources`.
// `compare`: then (`past`) and `now`, two sourced values side by side (« 2010 → 2026 »).
//   Without its own `year`, it counts as `now.year`.
// `year`: a year marker, the year huge, that opens the slides of that year.
//   `line`, if any, says what the year holds; no figure in it (it has no source).
// `link` (figure, text, photo): the official page, shown next to the sources.
// `switch`: the « Et maintenant ? » pivot from 2006 → 2026 to 2026 → 2046.
// `project`: a project to follow, by id (it must be in the wrap's `projects`).
// `remains`: what is left to do, honestly: the editorial rule asks for one.
// `recap`: the last slide, exactly 3 figures.
// No two neighbouring slides share a kind (the test checks it).

/**
 * A dated step of a project. Once its date has passed and the user hasn't
 * seen it, it is a « Nouvelle étape » (D-010, seen ids stored per D-009).
 */
interface Milestone {
  /** Unique across all wraps, stored by Mon musée: `bbnj-cop1`. */
  id: string
  /**
   * `YYYY-MM-DD`. When the source gives only a deadline year or month
   * (« d'ici 2030 »), use its last day (`2030-12-31`); never guess a day.
   */
  date: string
  /** What happens, in a few words: « Entrée en vigueur ». */
  label: string
  sources: Source[]
}

/** A real project under way (2026 → 2046), to follow from Mon musée. */
export interface Project {
  /** Unique across all wraps, stored when followed: `bbnj`. */
  id: string
  theme: ThemeId
  name: string
  /** Who carries it: « Les membres de l'OMC ». */
  who: string
  /** Where: a place, a sea, « le monde entier ». */
  where: string
  /** One sentence: what it changes. */
  summary: string
  /** In date order, some passed and some to come. */
  milestones: Milestone[]
  sources: Source[]
  /** A photograph of it (a site, a species), shown on the project slide's header. */
  image?: Image
  /** Its official page: the programme, the treaty, the agency. */
  link?: Link
}

/** One theme's wrap: 14 to 18 slides, then its projects. */
export interface Wrap {
  theme: ThemeId
  /** Shown on home and shared: « Océans : 2006 → 2046 ». */
  title: string
  /**
   * Ordered: the wins of 2006 → today in year order, a `switch`, the projects
   * in the order of their next milestone, `remains`, and a `recap` last.
   */
  slides: Slide[]
  projects: Project[]
}
