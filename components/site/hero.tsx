'use client'

import { useContent } from './content-provider'
import { CircularBadge } from './circular-badge'
import { HeroHeadline, RoleCycler } from './hero-headline'
import { HeroStage } from './hero-stage'
import { MagneticButton } from './magnetic-button'

/**
 * Phones and tablets, top to bottom: label, an "art zone" that holds the
 * flower and the badge, then the name, the intro card and the two buttons.
 * The art zone takes whatever height is left, so the flower can never sit on
 * top of the name or the card.
 *
 * From 1024px up the art zone dissolves (`lg:contents`): the 3D scene fills
 * the right side of the hero and the badge sits over it.
 */
export function Hero() {
  const { site } = useContent()
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col gap-6 overflow-hidden px-5 pb-8 pt-24 md:gap-8 md:px-10 md:pb-10 md:pt-32 lg:justify-between lg:gap-10"
    >
      {/* Soft blurred light in the brand colours, behind everything in the hero. */}
      <div aria-hidden="true" className="hero-glow">
        <span className="glow-orb glow-orb-violet" />
        <span className="glow-orb glow-orb-pink" />
        <span className="glow-orb glow-orb-magenta" />
      </div>

      <p className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-foreground/90">
        <span>{site.jobTitle}</span>
        <span className="hidden md:block">Brand identity · Visual storytelling</span>
      </p>

      <div className="relative min-h-32 flex-1 lg:contents">
        <HeroStage />
        <CircularBadge className="absolute bottom-0 left-0 z-10 lg:bottom-auto lg:left-auto lg:right-10 lg:top-40" />
      </div>

      <div className="lg:my-auto">
        <HeroHeadline />
      </div>

      <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
        {/* No fixed height: the card grows with its content, so the role line is never clipped. */}
        <div className="w-full space-y-3 rounded-2xl border border-foreground/20 bg-background/85 p-5 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.9)] backdrop-blur-xl md:min-w-0 md:max-w-sm md:flex-1">
          <RoleCycler />
          <p className="text-pretty text-sm leading-relaxed text-foreground/90">{site.heroIntro}</p>
        </div>
        {/* Phones: two equal buttons spanning the card's width. Wider: side by side, never stacked. */}
        <div className="flex flex-wrap gap-3 md:shrink-0 md:flex-nowrap">
          <MagneticButton href="#work" variant="solid" className="flex-1 md:flex-none">
            View Work
          </MagneticButton>
          <MagneticButton href="#contact" className="flex-1 md:flex-none">
            {'Let’s Talk'}
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
