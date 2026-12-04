// Step 2 of first launch (#82): the subject's question, and the button that
// saves the themes and goes home, where the wrap of the day waits.

export const themesStep = {
  // Split so the page keeps « Qu’est-ce » on one line (#134): a hard hyphen
  // is a break opportunity, and Fraunces has no non-breaking hyphen glyph.
  questionLead: 'Qu’est-ce',
  questionRest: ' qui te fait vibrer\u00a0?',
  // Tablet and desktop only (#130): the phone has no room for it.
  introLead: 'Un thème ou plusieurs. Ton wrap du jour est tiré de ceux-là',
  introDesktop: ', et tu peux les changer quand tu veux',
  submit: 'Voir mon wrap du jour',
} as const
