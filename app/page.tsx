// Design showcase (issue #2): the tokens, fonts and primitives every screen
// builds on, until the real home replaces this page.
import { Buttons } from './_sections/buttons'
import { Hero } from './_sections/hero'
import { SampleSlide } from './_sections/sample-slide'
import { Themes } from './_sections/themes'

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <SampleSlide />
      <Themes />
      <Buttons />
    </main>
  )
}
