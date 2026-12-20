import { SectionHeading } from '@/components/iced/section-heading'
import { processSteps } from '@/lib/portfolio-data'

export function BrewSteps() {
  return (
    <section id="brew" className="border-b border-line">
      <div className="mx-auto max-w-[90rem] px-6 py-24 md:px-10 lg:py-32">
        <SectionHeading eyebrow="The recipe" title="How it&apos;s brewed" />

        <ol className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-6 bg-background p-8">
              <span className="font-display text-7xl leading-none text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-4xl uppercase">{step.title}</h3>
              <p className="leading-relaxed text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
