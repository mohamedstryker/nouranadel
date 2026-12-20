import Image from 'next/image'
import { aboutCopy, services, stats } from '@/lib/portfolio-data'

export function TactileAbout() {
  return (
    <section id="about" className="grid gap-10 px-5 py-24 md:grid-cols-12 md:px-10">
      <div className="clay relative aspect-square overflow-hidden rounded-[3rem] md:col-span-5">
        <Image
          src="/about/portrait-collage.png"
          alt="Abstract collage artwork from Nouran Adel's design practice"
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center gap-8 md:col-span-6 md:col-start-7">
        <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-tight">
          Art direction with a soft edge.
        </h2>
        <p className="text-lg leading-relaxed text-muted">{aboutCopy}</p>
        <dl className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="clay flex flex-col gap-2 rounded-3xl p-5">
              <dt className="text-xs text-muted">{stat.label}</dt>
              <dd className="font-display text-4xl font-medium">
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

export function TactileServices() {
  return (
    <section id="services" className="px-5 py-24 md:px-10">
      <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium tracking-tight">What I make</h2>

      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.title} className="clay flex flex-col gap-5 rounded-[2.5rem] p-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 px-2 pb-3">
              <h3 className="font-display text-3xl font-medium">{service.title}</h3>
              <p className="leading-relaxed text-muted">{service.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-3 text-xs">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable} className="rounded-full bg-background px-3 py-1">
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
