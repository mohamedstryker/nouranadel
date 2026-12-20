import { processSteps, testimonials } from '@/lib/portfolio-data'

export function TactileStory() {
  return (
    <section className="px-5 py-24 md:px-10">
      <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium tracking-tight">How it works</h2>
      <ol className="mt-12 grid gap-6 md:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.title} className="clay flex flex-col gap-3 rounded-[2rem] p-6">
            <span className="w-fit rounded-full bg-background px-3 py-1 text-xs">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-2xl font-medium">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-28 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium tracking-tight">Kind words</h2>
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {testimonials.map((item) => (
          <li key={item.name} className="clay flex flex-col justify-between gap-8 rounded-[2.5rem] p-8">
            <blockquote className="font-display text-2xl leading-snug">{`“${item.quote}”`}</blockquote>
            <p className="text-sm text-muted">
              {item.name} — {item.role}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
