import { processSteps, testimonials } from '@/lib/portfolio-data'

export function KineticStory() {
  return (
    <section className="border-t border-line px-5 py-28 md:px-10">
      <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.9] tracking-tight">Process</h2>
      <ol className="mt-14 grid gap-10 md:grid-cols-4">
        {processSteps.map((step) => (
          <li key={step.title} className="flex flex-col gap-4">
            <h3 className="font-display text-5xl font-bold tracking-tight">{step.title}</h3>
            <p className="leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-32 font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.9] tracking-tight">
        Kind words
      </h2>
      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {testimonials.map((item) => (
          <li key={item.name} className="flex flex-col justify-between gap-8 rounded-3xl bg-surface p-8">
            <blockquote className="font-display text-2xl font-medium leading-snug">{`“${item.quote}”`}</blockquote>
            <p className="text-sm text-muted">
              {item.name} — {item.role}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
