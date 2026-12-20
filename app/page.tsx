import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { CustomCursor } from '@/components/site/custom-cursor'
import { Hero } from '@/components/site/hero'
import { IntroLoader } from '@/components/site/intro-loader'
import { Marquee } from '@/components/site/marquee'
import { MotionProvider } from '@/components/site/motion-provider'
import { Process } from '@/components/site/process'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteNav } from '@/components/site/site-nav'
import { Services } from '@/components/site/services'
import { StarField } from '@/components/site/star-field'
import { Testimonials } from '@/components/site/testimonials'
import { Work } from '@/components/site/work'
import { ContentProvider } from '@/components/site/content-provider'
import { getContent } from '@/lib/content-store'

export default async function Page() {
  // Whatever was last saved in the dashboard (/admin), or the starting content.
  const content = await getContent()
  const { site, services } = content

  // Structured data so search engines understand who the site is about.
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.jobTitle,
    description: site.seoDescription,
    ...(site.url ? { url: site.url } : {}),
    ...(site.email ? { email: `mailto:${site.email}` } : {}),
    knowsAbout: services.map((service) => service.title),
    sameAs: site.socials.map((social) => social.href).filter(Boolean),
  }

  return (
    <ContentProvider content={content}>
    <MotionProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:font-mono focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to content
      </a>

      <StarField />
      <CustomCursor />
      <IntroLoader />
      <SiteNav />

      {/* overflow-x-clip (not hidden) stops sideways scroll without breaking the pinned Process section. */}
      <main id="main" tabIndex={-1} className="relative overflow-x-clip focus:outline-none">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <SiteFooter />

      {/* "<" is escaped so text typed in the dashboard can never close this script tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
    </MotionProvider>
    </ContentProvider>
  )
}
