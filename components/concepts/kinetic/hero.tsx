const cyclingWords = ['identities', 'campaigns', 'packaging', 'posters']

export function KineticHero() {
  return (
    <section id="top" className="flex min-h-[calc(100dvh-4.5rem)] flex-col justify-between gap-16 px-5 pb-10 pt-8 md:px-10">
      <p className="text-sm text-muted">Graphic designer — brand identity &amp; art direction</p>

      <h1 className="font-display text-[clamp(4.5rem,19vw,20rem)] font-extrabold leading-[0.85] tracking-[-0.04em]">
        <span className="rise block text-outline">Nouran</span>
        <span className="rise block" style={{ animationDelay: '120ms' }}>
          Adel<span className="text-accent">.</span>
        </span>
      </h1>

      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <p className="flex flex-wrap items-baseline gap-x-3 font-display text-3xl font-semibold leading-none md:text-5xl">
          <span>I design</span>
          <span className="relative inline-block h-[1em] overflow-hidden text-accent">
            <span className="sr-only">{cyclingWords.join(', ')}</span>
            <span aria-hidden="true" className="kinetic-cycle flex flex-col">
              {cyclingWords.map((word) => (
                <span key={word} className="block h-[1em] leading-none">
                  {word}
                </span>
              ))}
            </span>
          </span>
          <span>that move.</span>
        </p>

        <div className="flex gap-3">
          <a
            href="#work"
            className="rounded-full bg-foreground px-6 py-3 font-medium text-background hover:bg-accent hover:text-background"
          >
            See the work
          </a>
          <a href="#contact" className="rounded-full border border-line px-6 py-3 font-medium hover:border-foreground">
            Let&apos;s talk
          </a>
        </div>
      </div>
    </section>
  )
}
