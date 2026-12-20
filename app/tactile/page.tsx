import { ConceptSwitcher } from '@/components/concepts/concept-switcher'
import { TactileContact } from '@/components/concepts/tactile/contact'
import { TactileHero } from '@/components/concepts/tactile/hero'
import { TactileNav } from '@/components/concepts/tactile/nav'
import { TactileStory } from '@/components/concepts/tactile/story'
import { TactileAbout, TactileServices } from '@/components/concepts/tactile/sections'
import { TactileWork } from '@/components/concepts/tactile/work'

export default function TactilePage() {
  return (
    <div data-concept="tactile" className="min-h-dvh overflow-x-clip bg-background font-body text-foreground antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <TactileNav />
      <main id="main">
        <TactileHero />
        <TactileAbout />
        <TactileServices />
        <TactileWork />
        <TactileStory />
        <TactileContact />
      </main>
      <ConceptSwitcher current="tactile" />
    </div>
  )
}
