import { ConceptSwitcher } from '@/components/concepts/concept-switcher'
import { KineticContact } from '@/components/concepts/kinetic/contact'
import { KineticHero } from '@/components/concepts/kinetic/hero'
import { KineticNav } from '@/components/concepts/kinetic/nav'
import { KineticStory } from '@/components/concepts/kinetic/story'
import { KineticAbout, KineticMarquee, KineticServices } from '@/components/concepts/kinetic/sections'
import { KineticWork } from '@/components/concepts/kinetic/work'

export default function KineticPage() {
  return (
    <div data-concept="kinetic" className="min-h-dvh overflow-x-clip bg-background font-body text-foreground antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <KineticNav />
      <main id="main">
        <KineticHero />
        <KineticMarquee />
        <KineticAbout />
        <KineticServices />
        <KineticWork />
        <KineticStory />
        <KineticContact />
      </main>
      <ConceptSwitcher current="kinetic" />
    </div>
  )
}
