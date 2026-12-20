import Image from 'next/image'
import { SectionHeading } from '@/components/iced/section-heading'
import { aboutCopy, projects, stats } from '@/lib/portfolio-data'

export function Backstage() {
  const featured = projects[1]

  return (
    <section id="backstage" className="border-b border-line">
      <div className="mx-auto grid max-w-[90rem] gap-16 px-6 py-24 md:px-10 lg:grid-cols-12 lg:py-32">
        <figure className="relative aspect-[4/5] overflow-hidden border border-line lg:col-span-5">
          <Image
            src={featured.image}
            alt={`${featured.title} artwork by Nouran Adel`}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </figure>

        <div className="flex flex-col gap-10 lg:col-span-7">
          <SectionHeading eyebrow="Backstage — About" title="The designer" />
          <p className="text-xl leading-relaxed md:text-2xl">{aboutCopy}</p>

          <dl className="grid grid-cols-3 gap-6 border-t border-line pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2">
                <dt className="text-xs tracking-[0.15em] text-muted uppercase">{stat.label}</dt>
                <dd className="font-display text-6xl leading-none text-accent md:text-7xl">
                  {stat.value}
                  {stat.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
