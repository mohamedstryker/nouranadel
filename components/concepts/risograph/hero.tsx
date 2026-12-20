import Image from 'next/image'

export function RisoHero() {
  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-line px-5 pb-16 pt-10 md:px-10 md:pb-24">
      <div className="riso-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative flex flex-wrap items-center justify-between gap-4 font-body text-xs uppercase tracking-[0.18em]">
        <span>Portfolio — Vol. 01</span>
        <span className="border-2 border-line bg-accent px-3 py-1">Available for projects</span>
      </div>

      <h1 className="riso-type relative mt-10 font-display text-[clamp(5.5rem,24vw,22rem)] uppercase leading-[0.8]">
        <span className="rise block">Nouran</span>
        <span className="rise block text-accent" style={{ animationDelay: '120ms' }}>
          Adel
        </span>
      </h1>

      <div className="relative mt-12 grid gap-10 md:grid-cols-12">
        <div className="flex flex-col justify-end gap-8 md:col-span-5 md:col-start-1 md:row-start-1">
          <p className="max-w-md text-lg leading-relaxed">
            Independent graphic designer crafting identities, campaigns and print that look unmistakable.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="border-2 border-line bg-foreground px-6 py-3 font-body text-sm uppercase tracking-[0.15em] text-background hover:bg-accent hover:text-foreground"
            >
              See the work
            </a>
            <a
              href="#contact"
              className="border-2 border-line px-6 py-3 font-body text-sm uppercase tracking-[0.15em] hover:bg-accent-2 hover:text-background"
            >
              Start a project
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/5] border-2 border-line bg-surface md:col-span-5 md:col-start-8 md:-rotate-2">
          <Image
            src="/work/lumen-coffee.png"
            alt="Lumen Coffee identity artwork"
            fill
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="riso-img object-cover"
          />
        </div>
      </div>
    </section>
  )
}
