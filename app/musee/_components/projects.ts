// Every project the content knows (D-010), for Mon musée's list and its
// figures: the saved state only keeps their ids (D-009).
import { catalogue } from '@/content'

export const projects = catalogue.flatMap(({ wrap }) => wrap?.projects ?? [])
