import Image from 'next/image'

export function TactileHero() {
  return (
    <section id="top" className="grid items-center gap-14 px-5 pb-24 pt-16 md:grid-cols-12 md:px-10 md:pt-24">
      <div className="flex flex-col gap-8 md:col-span-6">
        <p className="clay inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          Available for projects
        </p>

        <h1 className="rise font-display text-[clamp(3.5rem,8vw,7.5rem)] font-medium leading-[0.95] tracking-tight">
          Identities you can <em className="font-normal italic text-accent">hold</em> in your hand.
        </h1>

        <p className="max-w-md text-lg leading-relaxed text-muted">
          Independent graphic designer crafting brand identities, packaging and campaigns with real depth.
        </p>

        <div className="flex flex-wrap gap-4">
          <a href="#work" className="clay rounded-full px-7 py-4 font-medium">
            See the work
          </a>
          <a href="#contact" className="rounded-full bg-accent px-7 py-4 font-medium text-background">
            Start a project
          </a>
        </div>
      </div>

      <div className="relative md:col-span-5 md:col-start-8">
        <div className="clay relative aspect-[4/5] overflow-hidden rounded-[3rem] p-4">
          <div className="relative h-full w-full overflow-hidden rounded-[2.25rem]">
            <Image
              src="/work/vesper-jewelry.png"
              alt="Vesper Atelier identity artwork"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <p className="clay absolute -bottom-6 -left-4 rounded-full px-5 py-3 text-sm font-medium">
          Vesper Atelier — 2023
        </p>
      </div>
    </section>
  )
}
