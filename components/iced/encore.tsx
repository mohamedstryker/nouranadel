export function Encore() {
  return (
    <section id="encore" className="bg-accent text-background">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-12 px-6 py-24 md:px-10 lg:py-32">
        <p className="text-xs tracking-[0.25em] uppercase">Encore — Let&apos;s work</p>
        <h2 className="font-display text-[clamp(4.5rem,15vw,15rem)] leading-[0.92] uppercase">Request a track</h2>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed">
            Got a brand that needs a hit? Send the brief, the timeline and the vibe.
          </p>
          <a
            href="mailto:hello@nouranadel.com"
            className="rounded-full bg-background px-10 py-5 font-display text-3xl text-accent uppercase transition-opacity hover:opacity-90"
          >
            Email Nouran
          </a>
        </div>
      </div>
    </section>
  )
}
