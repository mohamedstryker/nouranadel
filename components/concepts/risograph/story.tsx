import { processSteps, testimonials } from '@/lib/portfolio-data'

export function RisoStory() {
  return (
    <section className="border-t-2 border-line px-5 py-24 md:px-10">
      <h2 className="font-display text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.85]">How it runs</h2>
      <ol className="mt-12 grid gap-8 md:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-3 border-t-4 border-accent pt-5">
            <span className="font-body text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="font-display text-3xl uppercase">{step.title}</h3>
            <p className="text-sm leading-relaxed">{step.description}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-28 font-display text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.85]">Kind words</h2>
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {testimonials.map((item) => (
          <li key={item.name} className="flex flex-col justify-between gap-8 border-2 border-line bg-surface p-6 md:p-8">
            <blockquote className="font-display text-2xl leading-tight">{`“${item.quote}”`}</blockquote>
            <p className="font-body text-xs uppercase tracking-[0.12em] text-muted">
              {item.name} — {item.role}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
