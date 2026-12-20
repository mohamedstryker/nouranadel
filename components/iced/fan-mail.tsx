import { SectionHeading } from '@/components/iced/section-heading'
import { testimonials } from '@/lib/portfolio-data'

export function FanMail() {
  return (
    <section id="reviews" className="border-b border-line">
      <div className="mx-auto max-w-[90rem] px-6 py-24 md:px-10 lg:py-32">
        <SectionHeading eyebrow="Reviews" title="Fan mail" />

        <ul className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <figure className="flex h-full flex-col justify-between gap-10 rounded-2xl border border-line bg-surface p-8">
                <blockquote className="text-xl leading-relaxed">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="flex flex-col gap-1">
                  <span className="text-sm font-medium">{testimonial.name}</span>
                  <span className="text-xs tracking-[0.15em] text-muted uppercase">{testimonial.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
