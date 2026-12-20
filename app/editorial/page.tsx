import { ConceptSwitcher } from '@/components/concepts/concept-switcher'
import { EditorialContact } from '@/components/concepts/editorial/contact'
import { EditorialHero } from '@/components/concepts/editorial/hero'
import { EditorialNav } from '@/components/concepts/editorial/nav'
import { EditorialStory } from '@/components/concepts/editorial/story'
import { EditorialAbout, EditorialServices } from '@/components/concepts/editorial/sections'
import { EditorialWork } from '@/components/concepts/editorial/work'

export default function EditorialPage() {
  return (
    <div data-concept="editorial" className="min-h-dvh overflow-x-clip bg-background font-body text-foreground antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <EditorialNav />
      <main id="main">
        <EditorialHero />
        <EditorialAbout />
        <EditorialServices />
        <EditorialWork />
        <EditorialStory />
        <EditorialContact />
      </main>
      <ConceptSwitcher current="editorial" />
    </div>
  )
}
