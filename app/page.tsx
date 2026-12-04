// Home (#10, the bento of #38): the screen people come back to. The wrap of
// the day, the streak and Mon musée as colour blocks, then every other wrap.
// From `md` (#131) the bento and « Tous les wraps » lay out on a grid of
// their own, one above the other.
// The page is a Server Component; the parts that read the saved state
// (D-009) are small client components.
import { AllWraps } from './_sections/all-wraps'
import { Bento } from './_sections/bento'
import { FirstVisit } from './_sections/first-visit'
import { Header } from './_sections/header'

export default function Home() {
  return (
    <main className="page-wide flex flex-1 flex-col gap-8 pb-12 md:gap-10 lg:pt-8">
      <FirstVisit />
      <div className="flex flex-col gap-5 md:gap-7">
        <Header />
        <Bento />
      </div>
      <AllWraps />
    </main>
  )
}
