'use client'

import Image from 'next/image'
import { isSlotImage } from '@/lib/portfolio-data'
import { useContent } from './content-provider'
import { AnimatedCounter } from './animated-counter'
import { SECTION_GUTTER, SECTION_PADDING, SectionHeading } from './section-heading'
import { SlotTag } from './slot-tag'
import { VinylRecord } from './vinyl-record'
import { WordReveal } from './word-reveal'

/**
 * Phones read top to bottom: heading, photo, paragraph, stats.
 * From 768px up it is two columns: photo on the left, all the text on the right.
 *
 * The text column uses `display: contents` on phones so its three parts can be
 * ordered around the photo; every block then sits on the same left margin.
 */
export function About() {
  const { site, aboutCopy, stats } = useContent()
  const portraitIsSlot = isSlotImage(site.portrait.src)

  return (
    <section id="about" aria-labelledby="about-title" className={`relative overflow-hidden ${SECTION_GUTTER} ${SECTION_PADDING}`}>
      <div aria-hidden="true" className="halftone halftone-fade pointer-events-none absolute inset-0 opacity-40" />
      {/* Pushed far enough into the corner that its bright label stays clear of the heading. */}
      <VinylRecord id="about-vinyl" className="pointer-events-none absolute -right-24 -top-16 size-[min(70vw,520px)] md:-right-40 md:-top-44 lg:-top-40" />

      {/* The column gap is smaller on tablets: twelve columns with 64px gaps need
          more room than a 768px screen has, which pushed the text past the margin. */}
      <div className="relative mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:items-center md:gap-x-8 lg:gap-x-16">
        <div className="relative order-2 md:order-none md:col-span-5">
          {/* The photo and its offset lime frame share this box, so neither one
              pokes outside the page margin. */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div aria-hidden="true" className="absolute inset-0 left-3 top-3 border-2 border-lime md:left-4 md:top-4" />
            <div
              className={`absolute inset-0 bottom-3 right-3 overflow-hidden rounded-tl-[40%] rounded-br-[40%] md:bottom-4 md:right-4 ${
                portraitIsSlot ? 'border-2 border-dashed border-lime/70' : 'border-2 border-foreground'
              }`}
            >
              <Image
                src={site.portrait.src}
                alt={portraitIsSlot ? 'Empty slot: portrait photo of Nouran Adel' : site.portrait.alt}
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
              {portraitIsSlot && (
                <span className="absolute inset-x-0 top-[12%] flex flex-col items-center gap-2 px-6 text-center">
                  <SlotTag>Slot — portrait photo</SlotTag>
                  <span className="rounded-full bg-background/90 px-3 py-1 font-mono text-xs text-foreground">
                    public/about/nouran.jpg
                  </span>
                </span>
              )}
            </div>

            <span aria-hidden="true" className="absolute -top-3 left-8 h-7 w-28 -rotate-8 bg-lime/70" />
            <span aria-hidden="true" className="absolute bottom-0 right-8 h-7 w-24 rotate-6 bg-lime/70" />

            <p className="absolute right-1 top-1/3 max-w-[11rem] rotate-6 rounded-xl bg-background/90 px-3 py-2 text-sm leading-snug text-lime backdrop-blur-sm md:-right-4">
              only the good stuff survives the brief ✦
            </p>

            <p className="gradient-fill absolute bottom-16 left-1 -rotate-6 border-2 border-foreground px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-background md:-left-3">
              Open for projects
            </p>
          </div>
        </div>

        <div className="contents md:col-span-6 md:col-start-7 md:block">
          <SectionHeading label="About" id="about-title" className="order-1 md:order-none">
            Art direction with <span className="text-gradient">a little</span>{' '}
            <span className="text-outline">rebellion.</span>
          </SectionHeading>

          <WordReveal
            text={aboutCopy}
            className="order-3 max-w-prose text-pretty text-base leading-relaxed md:order-none md:mt-10 md:text-lg"
          />

          <dl className="order-4 grid grid-cols-3 gap-4 border-t border-foreground/20 pt-8 md:order-none md:mt-14">
            {stats.map((stat, index) => (
              // dt comes first in the markup (valid <dl>); it is shown under the number visually.
              <div key={index} className="flex flex-col-reverse justify-end gap-2">
                <dt className="font-mono text-xs uppercase leading-snug tracking-[0.12em] text-muted-foreground">{stat.label}</dt>
                <dd className="font-display text-4xl leading-none md:text-5xl">
                  <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
