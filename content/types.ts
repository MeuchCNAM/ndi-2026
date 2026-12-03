/*
 * The shape of every wrap (D-010). The player, home, Mon musée and the eight
 * theme files all read these types: change them only with every consumer.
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

/** The slides of a wrap, by `kind`. The player has one renderer per kind. */
export type Slide = { color: SlideColor } & (
  | ({ kind: 'figure'; detail?: string } & Figure)
  | { kind: 'text'; title: string; body?: string; sources?: Source[] }
  | { kind: 'switch'; title: string; body: string }
  | { kind: 'project'; projectId: string }
  | { kind: 'remains'; title: string; items: Figure[] }
  | { kind: 'recap'; title: string; figures: [Figure, Figure, Figure] }
)
// `figure`: the huge value. `detail`, if any, is the "En savoir plus" panel
//   (a few sentences of context; the panel lists `sources` under it).
// `text`: a title card, or a sentence without a figure. If it states a fact,
//   it cites `sources` like a figure.
// `switch`: the « Et maintenant ? » pivot from 2006 → 2026 to 2026 → 2046.
// `project`: a project to follow, by id (it must be in the wrap's `projects`).
// `remains`: what is left to do, honestly: the editorial rule asks for one.
// `recap`: the last slide, exactly 3 figures.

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
}

/** One theme's wrap: 10 to 14 slides, then its projects. */
export interface Wrap {
  theme: ThemeId
  /** Shown on home and shared: « Océans : 2006 → 2046 ». */
  title: string
  /** Ordered: wins, a `switch`, projects, `remains`, and a `recap` last. */
  slides: Slide[]
  projects: Project[]
}
