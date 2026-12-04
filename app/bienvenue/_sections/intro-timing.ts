// Step 1's entrance clock (#82), shared by the words and the button: the
// title's first letter lands after the front card, then one every LETTER_STEP ms.
export const TITLE_AT = 240
export const LETTER_STEP = 35

export const at = (ms: number) => ({ animationDelay: `${ms}ms` })
