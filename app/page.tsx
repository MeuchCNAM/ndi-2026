// Home (#10): the screen people come back to. The wrap of the day first,
// the streak, then every wrap by theme. The page is a Server Component; the
// parts that read the saved state (D-009) are small client sections.
import { AllWraps } from './_sections/all-wraps'
import { FirstVisit } from './_sections/first-visit'
import { Header } from './_sections/header'
import { TodayWrap } from './_sections/today-wrap'

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-8 pb-12">
      <FirstVisit />
      <Header />
      <TodayWrap />
      <AllWraps />
    </main>
  )
}
