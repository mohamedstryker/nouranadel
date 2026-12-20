import Image from 'next/image'
import { SectionHeading } from '@/components/iced/section-heading'
import { services } from '@/lib/portfolio-data'

export function Menu() {
  return (
    <section id="menu" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-[90rem] px-6 py-24 md:px-10 lg:py-32">
        <SectionHeading eyebrow="Side B — Services" title="On the menu" />

        <ul className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2">
          {services.map((service, index) => (
            <li key={service.title} className="flex gap-6 bg-background p-6 md:p-8">
              <div className="relative size-28 shrink-0 overflow-hidden rounded-full md:size-36">
                <Image src={service.image} alt="" fill sizes="144px" className="object-cover" />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-4xl uppercase">{service.title}</h3>
                  <span className="text-xs text-muted tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <p className="leading-relaxed text-muted">{service.description}</p>
                <ul className="flex flex-wrap gap-2 text-xs tracking-[0.15em] uppercase">
                  {service.deliverables.map((item) => (
                    <li key={item} className="rounded-full border border-line px-3 py-1 text-accent">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
