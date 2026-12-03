// The first-launch intro: the pitch and the one figure behind it, with its
// source (the editorial rule applies to us too, docs/subject.md). The ADEME
// « 16,6 millions » is left out until checked in the report itself.

type Intro = {
  brand: string
  pitch: string
  figure: { value: string; label: string; source: { label: string; url: string } }
  question: string
}

export const intro: Intro = {
  brand: 'Ça marche.',
  pitch: 'Contre l’éco-anxiété, pas des bonnes nouvelles : des preuves que ça marche.',
  figure: {
    value: '75 %',
    label: 'des 16–25 ans trouvent le futur effrayant (enquête dans 10 pays).',
    source: {
      label: 'Hickman et al., The Lancet Planetary Health, 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/34895496/',
    },
  },
  question: 'Qu’est-ce qui te fait vibrer ?',
}
