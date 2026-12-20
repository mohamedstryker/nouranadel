import Image from 'next/image'
import { aboutCopy, services, stats } from '@/lib/portfolio-data'

const marqueeItems = services.map((service) => service.title)

export function RisoMarquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-b-2 border-line bg-accent-2 py-5 text-background">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-5xl uppercase">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={`${item}-${index}`}>{item} •</span>
        ))}
      </div>
    </div>
  )
}

export function RisoAbout() {
  return (
    <section id="about" className="grid gap-12 px-5 py-24 md:grid-cols-12 md:px-10">
      <div className="relative aspect-[4/5] border-2 border-line bg-surface md:col-span-5">
        <Image
          src="/about/portrait-collage.png"
          alt="Abstract collage artwork from Nouran Adel's design practice"
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="riso-img object-cover"
        />
      </div>

      <div className="flex flex-col gap-8 md:col-span-6 md:col-start-7">
        <h2 className="font-display text-[clamp(3rem,7vw,6rem)] uppercase leading-[0.88]">
          Art direction with a little rebellion.
        </h2>
        <p className="max-w-xl text-lg leading-relaxed">{aboutCopy}</p>
        <dl className="grid grid-cols-3 gap-4 border-t-2 border-line pt-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <dt className="font-body text-xs uppercase tracking-[0.12em] text-muted">{stat.label}</dt>
              <dd className="font-display text-6xl leading-none">
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function RisoServices() {
  return (
    <section id="services" className="border-t-2 border-line px-5 py-24 md:px-10">
      <h2 className="font-display text-[clamp(4rem,12vw,11rem)] uppercase leading-[0.82]">Services</h2>

      <ul className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.title} className="flex flex-col gap-5 border-2 border-line bg-surface p-5">
            <div className="relative aspect-[4/3] overflow-hidden border-2 border-line bg-background">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                className="riso-img object-cover"
              />
            </div>
            <h3 className="font-display text-4xl uppercase">{service.title}</h3>
            <p className="leading-relaxed">{service.description}</p>
            <ul className="mt-auto flex flex-wrap gap-2 font-body text-xs uppercase tracking-[0.1em]">
              {service.deliverables.map((deliverable) => (
                <li key={deliverable} className="border border-line px-2 py-1">
                  {deliverable}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
