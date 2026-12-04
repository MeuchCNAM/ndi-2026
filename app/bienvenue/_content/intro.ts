// Step 1 of first launch (#82): « Bienvenue », then what the app is in a
// lead and two lines (what, how, what you do: #63's meaning, cut down so the
// step breathes). The « 75 % » figure left this screen in #82: it said why
// the app exists, this step only says what it is, and a figure needs its
// source line beside it, which crowded the screen again.

type Intro = {
  title: string
  brand: string
  lead: string
  lines: readonly string[]
  next: string
  /** Under or beside the button from `md` only (#129): the phone keeps its four parts. */
  note: string
}

export const intro: Intro = {
  title: 'Bienvenue',
  brand: 'dans Munch.',
  lead: 'Le musée des réussites de l’humanité, de 2006 à 2046.',
  lines: [
    'Un wrap par thème, à passer d’un tap\u00a0: ce qu’on a réussi, puis les projets en cours.',
    'Un wrap par jour, chiffres sourcés. Tes projets se suivent dans Mon musée.',
  ],
  next: 'Choisir mes thèmes',
  note: 'Sans compte. Tout reste sur ton appareil.',
}
