import type { Slide } from '@/content/types'

/** One kind of slide, for its renderer's props: `SlideOf<'figure'>`. */
export type SlideOf<K extends Slide['kind']> = Extract<Slide, { kind: K }>
