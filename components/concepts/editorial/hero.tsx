import Image from 'next/image'

export function EditorialHero() {
  return (
    <section id="top" className="px-5 pb-20 pt-8 md:px-10">
      <div className="flex flex-wrap justify-between gap-4 border-b border-line pb-3 font-body text-xs uppercase tracking-[0.14em]">
        <span>Portfolio</span>
        <span>Edition 2026</span>
        <span>Available for projects</span>
      </div>

      <h1 className="rise pt-10 font-display text-[clamp(5rem,16vw,15rem)] leading-[0.85] tracking-[-0.02em]">
        Nouran <em className="italic text-accent">Adel</em>
      </h1>

      <div className="mt-12 grid gap-10 border-t border-line pt-8 md:grid-cols-12">
        <div className="flex flex-col gap-8 md:col-span-4 md:col-start-1">
          <p className="font-display text-3xl leading-snug">
            Independent graphic designer crafting identities, campaigns and print.
          </p>
          <a href="#work" className="w-fit border-b border-foreground pb-1 font-body text-sm hover:border-accent hover:text-accent">
            Read the selected work
          </a>
        </div>

        <figure className="md:col-span-5 md:col-start-8">
          <div className="relative aspect-[4/5] border border-line bg-surface">
            <Image
              src="/work/lumen-coffee.png"
              alt="Lumen Coffee identity artwork"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 font-body text-xs text-muted">
            Fig. 1 — Lumen Coffee, identity and packaging, 2025.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
