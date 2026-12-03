// Showcase of the pill buttons on the night background.
import { Bookmark } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function Buttons() {
  return (
    <section aria-labelledby="buttons-title" className="flex flex-col gap-4 px-6 pt-6 pb-12">
      <h2 id="buttons-title" className="font-heading text-3xl font-bold">
        Des boutons ronds
      </h2>
      <div className="flex flex-col gap-3">
        <Button size="lg">Commencer</Button>
        <Button variant="secondary">
          <Bookmark aria-hidden />
          Suivre ce projet
        </Button>
        <Button variant="outline">Wrap suivant</Button>
      </div>
    </section>
  )
}
