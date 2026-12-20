import Image from 'next/image'
import { aboutCopy, services, stats } from '@/lib/portfolio-data'

export function EditorialAbout() {
  return (
    <section id="about" className="grid gap-12 border-t border-line px-5 py-24 md:grid-cols-12 md:px-10">
      <h2 className="font-body text-xs uppercase tracking-[0.14em] text-muted md:col-span-3">About</h2>

      <div className="flex flex-col gap-10 md:col-span-9">
        <p className="font-display text-[clamp(2rem,4vw,3.5rem)] italic leading-[1.1]">{aboutCopy}</p>
        <dl className="grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 border-b border-line py-5 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
              <dt className="font-body text-xs uppercase tracking-[0.14em] text-muted">{stat.label}</dt>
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

export function EditorialServices() {
  return (
    <section id="services" className="border-t border-line px-5 py-24 md:px-10">
      <h2 className="font-body text-xs uppercase tracking-[0.14em] text-muted">Services</h2>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {services.map((service) => (
          <li key={service.title} className="grid gap-6 py-8 md:grid-cols-12 md:items-start">
            <div className="relative aspect-[4/3] border border-line bg-surface md:col-span-3">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 100vw"
                className="object-cover"
              />
            </div>
            <h3 className="font-display text-4xl leading-none md:col-span-3">{service.title}</h3>
            <p className="leading-relaxed text-muted md:col-span-4">{service.description}</p>
            <p className="font-body text-xs uppercase tracking-[0.1em] md:col-span-2">
              {service.deliverables.join(' / ')}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
