// How big a slide title can be and still fit 360px wide: a word never
// breaks, so the longest one decides. Words are split on plain spaces only:
// a non-breaking space glues « maintenant ? » into one 12-character word.
// Fraunces black runs about 0.52em a character; 312px of room at 360 wide.

export function titleSize(title: string): string {
  const longest = Math.max(...title.split(' ').map((word) => word.length))
  // A sentence wraps over several lines: keep it to a size that reads as one.
  if (title.length > 12) return longest <= 12 ? 'text-5xl/tight' : 'text-4xl/tight'
  if (longest <= 6) return 'text-8xl/none'
  if (longest <= 8) return 'text-7xl/none'
  if (longest <= 12) return 'text-5xl/none'
  return 'text-4xl/tight'
}
