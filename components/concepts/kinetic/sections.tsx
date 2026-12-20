import { aboutCopy, services, stats } from '@/lib/portfolio-data'

const marqueeItems = services.map((service) => service.title)

export function KineticMarquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden bg-accent py-4 text-background">
      <div className="marquee-track flex w-max gap-12 whitespace-nowrap font-display text-6xl font-bold uppercase">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={`${item}-${index}`}>{item} ✕</span>
        ))}
      </div>
    </div>
  )
}

export function KineticAbout() {
  return (
    <section id="about" className="px-5 py-28 md:px-10">
      <p className="font-display text-[clamp(2rem,4.6vw,4.5rem)] font-semibold leading-[1.05] tracking-tight">
        {aboutCopy}
      </p>
      <dl className="mt-20 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-2">
            <dd className="font-display text-7xl font-bold leading-none tracking-tight">
              {stat.value}
              {stat.suffix}
            </dd>
            <dt className="text-sm text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function KineticServices() {
  return (
    <section id="services" className="border-t border-line px-5 py-28 md:px-10">
      <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.9] tracking-tight">Services</h2>

      <ul className="mt-14 divide-y divide-line border-y border-line">
        {services.map((service) => (
          <li key={service.title} className="group grid gap-4 py-8 md:grid-cols-12 md:items-center">
            <h3 className="font-display text-4xl font-semibold tracking-tight transition-colors group-hover:text-accent md:col-span-4">
              {service.title}
            </h3>
            <p className="leading-relaxed text-muted md:col-span-5">{service.description}</p>
            <ul className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
              {service.deliverables.map((deliverable) => (
                <li key={deliverable} className="rounded-full border border-line px-3 py-1 text-xs">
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
