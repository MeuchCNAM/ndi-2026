// The first-launch intro: « Bienvenue », what the app is in three short lines
// (what, how, what you do: issue #63; the wording a cold reader understood
// best), the one figure behind it with its source (the editorial rule applies
// to us too, docs/subject.md), then the question the chooser answers. The
// ADEME « 16,6 millions » is left out until checked in the report itself.

type Intro = {
  title: string
  brand: string
  concept: readonly string[]
  figure: { value: string; label: string; source: { label: string; url: string } }
  question: string
}

export const intro: Intro = {
  title: 'Bienvenue',
  brand: 'dans Ça marche.',
  concept: [
    'Le musée des réussites de l’humanité, de 2006 à 2046, chiffres sourcés.',
    'Un wrap par thème, à passer d’un tap comme Spotify Wrapped : ce qu’on a réussi, puis les projets en cours.',
    'Choisis tes thèmes, regarde un wrap par jour, suis tes projets dans Mon musée.',
  ],
  figure: {
    value: '75 %',
    label: 'des 16–25 ans trouvent le futur effrayant (enquête dans 10 pays).',
    source: {
      label: 'The Lancet Planetary Health, 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/34895496/',
    },
  },
  question: 'Qu’est-ce qui te fait vibrer ?',
}
