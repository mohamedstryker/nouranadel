import { ConceptSwitcher } from '@/components/concepts/concept-switcher'
import { RisoContact } from '@/components/concepts/risograph/contact'
import { RisoHero } from '@/components/concepts/risograph/hero'
import { RisoNav } from '@/components/concepts/risograph/nav'
import { RisoStory } from '@/components/concepts/risograph/story'
import { RisoAbout, RisoMarquee, RisoServices } from '@/components/concepts/risograph/sections'
import { RisoWork } from '@/components/concepts/risograph/work'

export default function RisographPage() {
  return (
    <div data-concept="risograph" className="min-h-dvh overflow-x-clip bg-background font-body text-foreground antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:text-foreground"
      >
        Skip to content
      </a>
      <RisoNav />
      <main id="main">
        <RisoHero />
        <RisoMarquee />
        <RisoAbout />
        <RisoServices />
        <RisoWork />
        <RisoStory />
        <RisoContact />
      </main>
      <ConceptSwitcher current="risograph" />
    </div>
  )
}
