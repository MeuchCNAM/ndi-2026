// Home (#10, the bento of #38): the screen people come back to. The wrap of
// the day, the streak and Mon musée as colour blocks, then every other wrap.
// The page is a Server Component; the parts that read the saved state
// (D-009) are small client components.
import { AllWraps } from './_sections/all-wraps'
import { Bento } from './_sections/bento'
import { FirstVisit } from './_sections/first-visit'
import { Header } from './_sections/header'

export default function Home() {
  return (
    <main className="page-wide flex flex-1 flex-col gap-8 pb-12 lg:grid lg:grid-cols-2 lg:content-start lg:items-start lg:gap-x-10 lg:gap-y-0">
      <FirstVisit />
      <div className="flex flex-col gap-5">
        <Header />
        <Bento />
      </div>
      {/* Wide screens: the rows beside the bento (#106), level with the title. */}
      <div className="lg:pt-10">
        <AllWraps />
      </div>
    </main>
  )
}
