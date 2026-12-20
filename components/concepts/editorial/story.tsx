import { processSteps, testimonials } from '@/lib/portfolio-data'

export function EditorialStory() {
  return (
    <section className="border-t border-line px-5 py-24 md:px-10">
      <h2 className="font-body text-xs uppercase tracking-[0.14em] text-muted">Process</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-4">
        {processSteps.map((step) => (
          <li key={step.title} className="flex flex-col gap-3 border-t border-line pt-5">
            <h3 className="font-display text-4xl leading-none">{step.title}</h3>
            <p className="font-body text-sm leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-28 font-body text-xs uppercase tracking-[0.14em] text-muted">Testimonials</h2>
      <ul className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-2">
        {testimonials.map((item) => (
          <li key={item.name} className="flex flex-col gap-6 border-t border-line pt-6">
            <blockquote className="font-display text-3xl italic leading-tight">{`“${item.quote}”`}</blockquote>
            <p className="font-body text-sm text-muted">
              {item.name} — {item.role}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
