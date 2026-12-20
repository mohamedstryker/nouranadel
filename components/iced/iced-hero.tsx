import { Turntable } from '@/components/iced/turntable'
import { projects } from '@/lib/portfolio-data'

export function IcedHero() {
  const featured = projects[0]

  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 pt-12 pb-16 md:px-10 md:pt-16 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:items-end lg:pb-20">
        <div className="flex flex-col gap-8 lg:col-span-8">
          <p className="text-xs tracking-[0.25em] text-muted uppercase">
            Graphic designer, brand identity and art direction
          </p>
          <h1 className="font-display text-[clamp(5.5rem,22vw,21rem)] leading-[0.8] uppercase">
            <span className="block">Nouran</span>
            <span className="block text-accent">Adel</span>
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Identities, packaging and campaigns that play loud and stay on beat.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#setlist"
              className="rounded-full bg-accent px-7 py-3 font-display text-xl text-background uppercase transition-opacity hover:opacity-90"
            >
              Hear the setlist
            </a>
            <a
              href="#encore"
              className="rounded-full border border-line px-7 py-3 font-display text-xl uppercase transition-colors hover:border-accent hover:text-accent"
            >
              Request a track
            </a>
          </div>
        </div>

        <aside className="flex flex-col gap-5 lg:col-span-4 lg:items-end">
          <Turntable image={featured.image} alt={`${featured.title} cover artwork`} />
          <p className="text-xs tracking-[0.2em] text-muted uppercase">Now spinning: {featured.title}</p>
        </aside>
      </div>
    </section>
  )
}
