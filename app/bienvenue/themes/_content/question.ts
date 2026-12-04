// Step 2 of first launch (#82): the subject's question, and the button that
// saves the themes and goes home, where the wrap of the day waits.

export const themesStep = {
  // Split so the page keeps « Qu’est-ce » on one line (#134): a hard hyphen
  // is a break opportunity, and Fraunces has no non-breaking hyphen glyph.
  questionLead: 'Qu’est-ce',
  questionRest: ' qui te fait vibrer\u00a0?',
  submit: 'Voir mon wrap du jour',
} as const
