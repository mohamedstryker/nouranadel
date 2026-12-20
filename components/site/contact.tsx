'use client'

import { useContent } from './content-provider'
import { MagneticButton } from './magnetic-button'
import { SECTION_GUTTER } from './section-heading'
import { SectionLabel } from './section-label'
import { SlotTag } from './slot-tag'
import { VinylRecord } from './vinyl-record'

const stickerRotations = ['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3']

const contactLinkClass =
  'inline-flex min-h-11 items-center break-all text-lg font-medium underline decoration-pink decoration-2 underline-offset-4 transition-colors hover:text-pink md:text-xl'

export function Contact() {
  const { site, emailHref, whatsappHref, whatsappDisplay } = useContent()
  const [firstName] = site.name.split(' ')

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`relative overflow-hidden ${SECTION_GUTTER} pb-10 pt-20 md:pb-16 md:pt-28 lg:pt-36`}
    >
      <VinylRecord id="contact-vinyl" className="pointer-events-none absolute -bottom-24 -left-24 size-[min(60vw,460px)]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionLabel>Contact</SectionLabel>
        <h2
          id="contact-title"
          className="mt-4 text-balance font-display text-[clamp(2.75rem,12vw,4.5rem)] uppercase leading-[0.88] tracking-[-0.04em] md:mt-6 md:text-[clamp(2.5rem,9vw,8.5rem)]"
        >
          {'Let’s make something '}
          <span className="text-gradient">unreal</span>
        </h2>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          Tell me about the brand, the timeline and what you need. Email or WhatsApp, whichever is easier for you.
        </p>

        {/* Primary action with the two direct contact routes right beside it.
            Phones: the button spans the full width so it is easy to hit with a thumb. */}
        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:flex-wrap md:items-center md:gap-x-12">
          <MagneticButton
            href={emailHref || whatsappHref || '#contact'}
            variant="solid"
            className="w-full sm:w-auto sm:self-start md:self-auto"
          >
            Start a project
          </MagneticButton>

          <dl className="grid gap-6 sm:grid-cols-2 sm:gap-12 md:flex">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.25em] text-lime">Email</dt>
              <dd className="mt-2">
                {emailHref ? (
                  <a href={emailHref} data-cursor="hover" translate="no" className={contactLinkClass}>
                    {site.email}
                  </a>
                ) : (
                  <SlotTag>Slot — add email</SlotTag>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.25em] text-lime">WhatsApp</dt>
              <dd className="mt-2">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className={`${contactLinkClass} tabular-nums`}
                  >
                    {whatsappDisplay}
                    <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                  </a>
                ) : (
                  <SlotTag>Slot — add WhatsApp number</SlotTag>
                )}
              </dd>
            </div>
          </dl>
        </div>

        <ul aria-label="Social profiles" className="mt-10 flex flex-wrap gap-3 border-t border-foreground/15 pt-8 md:mt-12">
          {site.socials.map((link, index) => (
            // Empty slots take a full row on phones so the three line up; real links sit side by side.
            <li key={index} className={link.href ? '' : 'w-full sm:w-auto'}>
              {link.href ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className={`${stickerRotations[index % stickerRotations.length]} inline-flex min-h-11 items-center border-2 border-foreground px-4 font-mono text-sm uppercase tracking-[0.12em] transition-[transform,background-color,color] hover:rotate-0 hover:bg-lime hover:text-background`}
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <span className="flex min-h-11 items-center justify-between gap-3 border-2 border-dashed border-lime/60 px-4 font-mono text-sm uppercase tracking-[0.12em] text-foreground">
                  {link.label}
                  <SlotTag>Add link</SlotTag>
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* Phones: the wordmark is sized to span the content width, like the hero name. */}
        <a
          href="#top"
          data-cursor="hover"
          aria-label={`${firstName}, back to top`}
          className="group relative mt-14 block text-center font-display text-[min(22.5vw,26svh)] uppercase leading-[0.85] tracking-[-0.05em] md:mt-20 md:text-[15vw]"
        >
          <span className="text-outline block">{firstName}</span>
          <span
            aria-hidden="true"
            className="text-gradient absolute inset-0 block opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {firstName}
          </span>
        </a>
      </div>
    </section>
  )
}
