/**
 * The editable content of the site.
 *
 * `SiteContent` is the one document the dashboard (/admin) saves and the site
 * reads. `lib/portfolio-data.ts` holds the starting values; `normalizeContent`
 * cleans whatever comes back from storage or from the dashboard so the site
 * can never be handed a half-shaped document.
 *
 * This file has no server-only code: it is used by the dashboard in the
 * browser too.
 */
import {
  PROJECT_LAYOUTS,
  SLOT_COVER,
  SLOT_PORTRAIT,
  aboutCopy as defaultAboutCopy,
  defaultProjects,
  processSteps as defaultProcessSteps,
  services as defaultServices,
  site as defaultSite,
  stats as defaultStats,
  testimonials as defaultTestimonials,
  type ProcessStep,
  type Project,
  type MediaKind,
  type ProjectImage,
  type ProjectInput,
  type Service,
  type Stat,
  type Testimonial,
} from './portfolio-data'

export type SocialLink = { label: string; href: string }

export type SiteSettings = {
  name: string
  jobTitle: string
  url: string
  seoTitle: string
  seoDescription: string
  email: string
  whatsapp: string
  whatsappMessage: string
  socials: SocialLink[]
  portrait: { src: string; alt: string }
  roles: string[]
  heroIntro: string
}

export type SiteContent = {
  site: SiteSettings
  aboutCopy: string
  stats: Stat[]
  projects: ProjectInput[]
  services: Service[]
  processSteps: ProcessStep[]
  testimonials: Testimonial[]
}

/** Content plus the values worked out from it (links, card sizes, ticker words). */
export type ResolvedContent = Omit<SiteContent, 'projects'> & {
  projects: Project[]
  emailHref: string
  whatsappHref: string
  whatsappDisplay: string
  marqueeWords: string[]
}

export const defaultContent: SiteContent = {
  site: defaultSite,
  aboutCopy: defaultAboutCopy,
  stats: defaultStats,
  projects: defaultProjects,
  services: defaultServices,
  processSteps: defaultProcessSteps,
  testimonials: defaultTestimonials,
}

/* ── Limits ────────────────────────────────────────────────────────────────── */

export const LIMITS = {
  projects: 60,
  gallery: 30,
  services: 20,
  processSteps: 10,
  testimonials: 20,
  stats: 6,
  socials: 12,
  roles: 10,
  tags: 12,
  deliverables: 12,
} as const

/* ── Cleaning helpers ──────────────────────────────────────────────────────── */

function text(value: unknown, fallback = '', max = 600): string {
  if (typeof value !== 'string') return fallback
  return value.replace(/\u0000/g, '').slice(0, max)
}

function line(value: unknown, fallback = '', max = 160): string {
  return text(value, fallback, max).replace(/[\r\n]+/g, ' ').trim()
}

function list<T>(value: unknown, max: number, clean: (item: unknown) => T | null): T[] {
  if (!Array.isArray(value)) return []
  const items: T[] = []
  for (const item of value.slice(0, max)) {
    const cleaned = clean(item)
    if (cleaned !== null) items.push(cleaned)
  }
  return items
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {}
}

/** Images may only be files of this site or https addresses. Anything else becomes an empty slot. */
function imageSrc(value: unknown, slot: string): string {
  const src = line(value, '', 600)
  if (src.startsWith('/') && !src.startsWith('//')) return src
  if (/^https:\/\//i.test(src)) return src
  return slot
}

/** Links may only be web addresses. "instagram.com/name" is accepted and completed. */
export function cleanLink(value: unknown): string {
  const raw = line(value, '', 400)
  if (!raw) return ''
  const withProtocol = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`
  try {
    const url = new URL(withProtocol)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : ''
  } catch {
    return ''
  }
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

/**
 * Turns a YouTube or Vimeo address (watch page, short link, or embed) into
 * its embed address. Anything else gives ''.
 */
export function videoEmbedUrl(value: unknown): string {
  const raw = cleanLink(value)
  if (!raw) return ''
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return ''
  }
  const host = url.hostname.replace(/^www\.|^m\./, '')
  const id = (pattern: RegExp, candidate: string | null | undefined) =>
    candidate && pattern.test(candidate) ? candidate : ''

  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const parts = url.pathname.split('/').filter(Boolean)
    const fromPath = ['embed', 'shorts', 'live'].includes(parts[0]) ? parts[1] : ''
    const videoId = id(/^[\w-]{6,20}$/, fromPath || url.searchParams.get('v'))
    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : ''
  }
  if (host === 'youtu.be') {
    const videoId = id(/^[\w-]{6,20}$/, url.pathname.split('/').filter(Boolean)[0])
    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : ''
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const parts = url.pathname.split('/').filter(Boolean)
    const numeric = parts.find((part) => /^\d{5,12}$/.test(part))
    if (!numeric) return ''
    // Unlisted videos carry a privacy hash after the id ("vimeo.com/123/abc" or "?h=abc").
    const after = parts[parts.indexOf(numeric) + 1]
    const hash = id(/^[a-f0-9]{6,20}$/i, url.searchParams.get('h') || after)
    return `https://player.vimeo.com/video/${numeric}${hash ? `?h=${hash}` : ''}`
  }
  return ''
}

/** Uploaded videos may only be https files (or files of this site). */
function videoSrc(value: unknown): string {
  const src = line(value, '', 600)
  if (src.startsWith('/') && !src.startsWith('//')) return src
  return /^https:\/\//i.test(src) ? src : ''
}

/* ── Normalize ─────────────────────────────────────────────────────────────── */

function cleanImage(value: unknown): ProjectImage | null {
  const item = record(value)
  const kind: MediaKind = item.kind === 'video' || item.kind === 'embed' ? item.kind : 'image'
  const alt = line(item.alt, '', 200)

  if (kind === 'video') {
    const src = videoSrc(item.src)
    return src ? { kind, src, alt } : null
  }
  if (kind === 'embed') {
    const src = videoEmbedUrl(item.src)
    return src ? { kind, src, alt } : null
  }
  return { kind, src: imageSrc(item.src, SLOT_COVER), alt }
}

function cleanProjects(value: unknown): ProjectInput[] {
  const usedSlugs = new Set<string>()

  return list(value, LIMITS.projects, (item) => {
    const project = record(item)
    const title = line(project.title, '', 120)

    // Slugs are the shareable link of a project, so each one must be unique.
    const baseSlug = slugify(line(project.slug)) || slugify(title) || 'project'
    let slug = baseSlug
    for (let copy = 2; usedSlugs.has(slug); copy++) slug = `${baseSlug}-${copy}`
    usedSlugs.add(slug)

    return {
      slug,
      title,
      client: line(project.client, '', 120),
      category: line(project.category, '', 60),
      year: line(project.year, '', 20),
      role: line(project.role, '', 200),
      summary: line(project.summary, '', 200),
      brief: text(project.brief, '', 1500),
      challenge: text(project.challenge, '', 1500),
      result: text(project.result, '', 1500),
      tags: list(project.tags, LIMITS.tags, (tag) => line(tag, '', 40) || null),
      image: imageSrc(project.image, SLOT_COVER),
      imageAlt: line(project.imageAlt, '', 200),
      behance: cleanLink(project.behance),
      gallery: list(project.gallery, LIMITS.gallery, cleanImage),
    }
  })
}

/**
 * Turns anything (saved JSON, a dashboard submission, nothing at all) into a
 * complete, safe `SiteContent`. Missing sections fall back to the defaults.
 */
export function normalizeContent(raw: unknown): SiteContent {
  const input = record(raw)
  const site = record(input.site)
  const portrait = record(site.portrait)
  const has = (key: string) => Array.isArray(input[key])

  return {
    site: {
      name: line(site.name, defaultSite.name, 80) || defaultSite.name,
      jobTitle: line(site.jobTitle, defaultSite.jobTitle, 80),
      url: cleanLink(site.url).replace(/\/$/, ''),
      seoTitle: line(site.seoTitle, defaultSite.seoTitle, 120),
      seoDescription: line(site.seoDescription, defaultSite.seoDescription, 300),
      email: line(site.email, '', 120),
      whatsapp: line(site.whatsapp, '', 30).replace(/\D/g, ''),
      whatsappMessage: line(site.whatsappMessage, defaultSite.whatsappMessage, 300),
      socials: Array.isArray(site.socials)
        ? list(site.socials, LIMITS.socials, (item) => {
            const social = record(item)
            const label = line(social.label, '', 40)
            return label ? { label, href: cleanLink(social.href) } : null
          })
        : defaultSite.socials,
      portrait: {
        src: imageSrc(portrait.src, SLOT_PORTRAIT),
        alt: line(portrait.alt, defaultSite.portrait.alt, 200),
      },
      roles: Array.isArray(site.roles)
        ? list(site.roles, LIMITS.roles, (role) => line(role, '', 40) || null)
        : defaultSite.roles,
      heroIntro: line(site.heroIntro, defaultSite.heroIntro, 300),
    },

    aboutCopy: typeof input.aboutCopy === 'string' ? text(input.aboutCopy, '', 1200).trim() : defaultAboutCopy,

    stats: has('stats')
      ? list(input.stats, LIMITS.stats, (item) => {
          const stat = record(item)
          const value = Number(stat.value)
          return {
            value: Number.isFinite(value) ? Math.max(0, Math.min(Math.round(value), 9_999_999)) : 0,
            suffix: line(stat.suffix, '', 4),
            label: line(stat.label, '', 40),
          }
        })
      : defaultStats,

    projects: has('projects') ? cleanProjects(input.projects) : defaultProjects,

    services: has('services')
      ? list(input.services, LIMITS.services, (item) => {
          const service = record(item)
          const title = line(service.title, '', 60)
          if (!title) return null
          return {
            title,
            description: text(service.description, '', 500).trim(),
            deliverables: list(service.deliverables, LIMITS.deliverables, (entry) => line(entry, '', 60) || null),
            image: imageSrc(service.image, SLOT_COVER),
          }
        })
      : defaultServices,

    processSteps: has('processSteps')
      ? list(input.processSteps, LIMITS.processSteps, (item) => {
          const step = record(item)
          const title = line(step.title, '', 40)
          return title ? { title, description: text(step.description, '', 400).trim() } : null
        })
      : defaultProcessSteps,

    testimonials: has('testimonials')
      ? list(input.testimonials, LIMITS.testimonials, (item) => {
          const testimonial = record(item)
          return {
            quote: text(testimonial.quote, '', 600).trim(),
            name: line(testimonial.name, '', 80),
            role: line(testimonial.role, '', 120),
          }
        })
      : defaultTestimonials,
  }
}

/* ── Site address ──────────────────────────────────────────────────────────── */

/**
 * The site's official address, used for Google (canonical link, sitemap) and
 * share previews. The SITE_URL environment variable wins, so a typo in the
 * dashboard can never point Google at the wrong domain; then the address
 * from the dashboard; then the address Vercel gave the site.
 */
export function siteBaseUrl(site: Pick<SiteSettings, 'url'>): string {
  const fromEnv = typeof process !== 'undefined' ? cleanLink(process.env.SITE_URL ?? '') : ''
  const vercelHost = typeof process !== 'undefined' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : ''
  return (fromEnv || site.url || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '')
}

/* ── Resolve ───────────────────────────────────────────────────────────────── */

/** Adds everything the site works out from the content: links, card sizes, ticker words. */
export function resolveContent(content: SiteContent): ResolvedContent {
  const { site } = content
  const whatsappDigits = site.whatsapp.replace(/\D/g, '')

  return {
    ...content,
    projects: content.projects.map((project, index) => ({
      ...project,
      layout: PROJECT_LAYOUTS[index % PROJECT_LAYOUTS.length],
    })),
    emailHref: site.email ? `mailto:${site.email}?subject=${encodeURIComponent('New project enquiry')}` : '',
    whatsappHref: whatsappDigits
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(site.whatsappMessage)}`
      : '',
    whatsappDisplay: whatsappDigits ? `+${whatsappDigits}` : '',
    marqueeWords: content.services.map((service) => service.title),
  }
}

/** A blank project, used by the dashboard's "Add project" button. */
export function emptyProject(position: number): ProjectInput {
  return {
    slug: '',
    title: `Project ${String(position).padStart(2, '0')}`,
    client: '',
    category: '',
    year: String(new Date().getFullYear()),
    role: '',
    summary: '',
    brief: '',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [],
  }
}
