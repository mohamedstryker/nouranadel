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
import { siteBaseUrl } from '@/lib/content'
import { getContent } from '@/lib/content-store'
import { isSlotImage } from '@/lib/portfolio-data'

export default async function Page() {
  // Whatever was last saved in the dashboard (/admin), or the starting content.
  const content = await getContent()
  const { site, services } = content

  // Structured data so Google and AI assistants know exactly who the site is
  // about: one person (Nouran), her website, and her work.
  const baseUrl = siteBaseUrl(site)
  const absolute = (src: string) => (/^https?:\/\//.test(src) ? src : baseUrl ? `${baseUrl}${src}` : src)
  const personId = `${baseUrl}/#person`
  const realProjects = content.projects.filter((project) => !isSlotImage(project.image))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        alternateName: [site.name.split(' ')[0], 'نوران عادل'],
        jobTitle: site.jobTitle,
        description: site.seoDescription,
        ...(baseUrl ? { url: `${baseUrl}/` } : {}),
        ...(site.email ? { email: `mailto:${site.email}` } : {}),
        ...(!isSlotImage(site.portrait.src) ? { image: absolute(site.portrait.src) } : {}),
        address: { '@type': 'PostalAddress', addressCountry: 'EG' },
        nationality: { '@type': 'Country', name: 'Egypt' },
        hasOccupation: { '@type': 'Occupation', name: 'Graphic Designer', occupationLocation: { '@type': 'Country', name: 'Egypt' } },
        knowsAbout: services.map((service) => service.title),
        sameAs: site.socials.map((social) => social.href).filter(Boolean),
        workExample: realProjects.map((project) => ({
          '@type': 'CreativeWork',
          name: project.title,
          ...(project.summary ? { description: project.summary } : {}),
          ...(project.category ? { genre: project.category } : {}),
          ...(project.year ? { dateCreated: project.year } : {}),
          image: absolute(project.image),
          ...(baseUrl ? { url: `${baseUrl}/?project=${project.slug}` } : {}),
          ...(project.behance ? { sameAs: project.behance } : {}),
          creator: { '@id': personId },
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        name: site.name,
        alternateName: [`${site.name} Portfolio`, 'نوران عادل'],
        ...(baseUrl ? { url: `${baseUrl}/` } : {}),
        inLanguage: 'en',
        author: { '@id': personId },
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${baseUrl}/#profile`,
        name: site.seoTitle,
        ...(baseUrl ? { url: `${baseUrl}/` } : {}),
        isPartOf: { '@id': `${baseUrl}/#website` },
        mainEntity: { '@id': personId },
        about: { '@id': personId },
      },
    ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </MotionProvider>
    </ContentProvider>
  )
}
