import { marqueeWords } from '@/lib/portfolio-data'

export function IcedMarquee() {
  const loop = [...marqueeWords, ...marqueeWords]

  return (
    <div aria-hidden="true" className="overflow-hidden border-b border-line bg-accent py-4 text-background">
      <div className="marquee-track flex w-max items-center gap-8 font-display text-4xl whitespace-nowrap uppercase">
        {loop.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center gap-8">
            {word}
            <span>/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
