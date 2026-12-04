// The bento (#38): the three reasons to come back, at a glance. The wrap of
// the day across both columns, then the streak and Mon musée side by side.
// From `lg` (#131), 12 columns: the wrap of the day takes 8 and two rows,
// the streak and Mon musée stack in the other 4.
// A Server Component: each block reads the saved state on its own (D-009).
import { MuseumBlock } from './museum-block'
import { StreakBlock } from './streak-block'
import { TodayBlock } from './today-block'

export function Bento() {
  return (
    <div className="grid grid-cols-2 gap-2.5 px-5 md:gap-4 md:px-0 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6">
      <TodayBlock />
      <StreakBlock />
      <MuseumBlock />
    </div>
  )
}
