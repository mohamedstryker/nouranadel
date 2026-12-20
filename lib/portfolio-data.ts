/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — THE STARTING CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  This is what the site shows before anything is edited in the dashboard
 *  (yoursite.com/admin). Once content is saved there, the saved version wins
 *  and this file is only the fallback. See lib/content.ts.
 *
 *  HOW SLOTS WORK
 *  • Anything still pointing at an image in `/slots/…` is an EMPTY SLOT. The
 *    site draws a dashed lime frame and a "Slot" tag on it so it is obvious
 *    what is still missing.
 *  • Contact details and testimonials are empty slots while their text is ''.
 *  • As soon as you put real content in, the slot marker disappears by itself.
 *    There is no second switch to flip.
 *
 *  WHERE TO PUT IMAGES
 *  • Project images:  public/work/<project-slug>/cover.jpg, 01.jpg, 02.jpg …
 *  • Portrait:        public/about/nouran.jpg
 *  • Then reference them here WITHOUT "public", e.g. '/work/project-01/cover.jpg'
 *  • Export JPG or WebP, about 2000px on the long edge, under ~400 KB each.
 */

/* ── Slot placeholders (do not edit) ───────────────────────────────────────── */

export const SLOT_COVER = '/slots/cover.svg'
export const SLOT_PORTRAIT = '/slots/portrait.svg'

/** True while an image path still points at a placeholder. */
export function isSlotImage(src: string) {
  return src.startsWith('/slots/')
}

/* ── Types ─────────────────────────────────────────────────────────────────── */

/**
 * One item of a case study gallery.
 * - 'image': a picture (the default when `kind` is missing).
 * - 'video': an uploaded video file (MP4 / WebM), played on the site.
 * - 'embed': a YouTube or Vimeo video; `src` is its embed address.
 */
export type MediaKind = 'image' | 'video' | 'embed'

export type ProjectImage = {
  src: string
  /** Describe what is in the picture (or video) for people who cannot see it. */
  alt: string
  kind?: MediaKind
}

export type Project = {
  /** Used in the shareable link: yoursite.com/?project=<slug>. Lowercase, no spaces. */
  slug: string
  title: string
  client: string
  category: string
  year: string
  /** What Nouran did on the project. */
  role: string
  /** One line, shown on the card in the grid. */
  summary: string
  /** Two to four sentences, shown at the top of the case study. */
  brief: string
  /** Optional. Leave '' to hide the block in the case study. */
  challenge: string
  /** Optional. Leave '' to hide the block in the case study. */
  result: string
  tags: string[]
  /** Cover image: used on the card and as the first image of the case study. */
  image: string
  imageAlt: string
  /** Optional link to the project on Behance. Leave '' to hide the button. */
  behance: string
  /** Large images and videos shown in the case study, in order. */
  gallery: ProjectImage[]
  /** Card size in the grid. Set automatically from PROJECT_LAYOUTS below. */
  layout: string
}

export type Service = {
  title: string
  description: string
  deliverables: string[]
  image: string
}

export type ProcessStep = {
  title: string
  description: string
}

export type Testimonial = {
  quote: string
  name: string
  role: string
}

export type Stat = {
  value: number
  suffix: string
  label: string
}

/* ── 1. Site, contact and SEO ──────────────────────────────────────────────── */

export const site = {
  name: 'Nouran Adel',
  jobTitle: 'Graphic Designer',

  /** TODO: the live address, e.g. 'https://nouranadel.com'. Needed for sharing previews. */
  url: 'https://www.nouranadel.art',

  /** Browser tab + Google title. */
  seoTitle: 'Nouran Adel — Graphic Designer, Brand Identity & Art Direction',
  /** Google + social preview description. Keep it under ~160 characters. */
  seoDescription:
    'Portfolio of Nouran Adel, a graphic designer creating brand identities, packaging, posters, social campaigns and art direction.',

  /** TODO: real email, e.g. 'hello@yourdomain.com'. */
  email: '',

  /** TODO: WhatsApp number, digits only with country code, e.g. '201001234567'. */
  whatsapp: '',
  /** Message pre-filled when someone opens the WhatsApp chat. */
  whatsappMessage: 'Hi Nouran, I would like to talk about a project.',

  /** TODO: add the full profile links. Any left as '' are shown as a slot. */
  socials: [
    { label: 'Instagram', href: '' },
    { label: 'Behance', href: '' },
    { label: 'LinkedIn', href: '' },
  ],

  /** TODO: replace with '/about/nouran.jpg' once the photo is in public/about. */
  portrait: {
    src: SLOT_PORTRAIT,
    alt: 'Portrait of Nouran Adel',
  },

  /** Roles that cycle in the hero card. */
  roles: ['Brand Identity', 'Visual Storytelling', 'Art Direction'],
  heroIntro: 'Independent graphic designer crafting identities, campaigns and print that look unmistakable.',
}

/** Ready-made links built from the details above ('' while the detail is missing). */
export const emailHref = site.email ? `mailto:${site.email}?subject=${encodeURIComponent('New project enquiry')}` : ''

const whatsappDigits = site.whatsapp.replace(/\D/g, '')
export const whatsappHref = whatsappDigits
  ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(site.whatsappMessage)}`
  : ''
export const whatsappDisplay = whatsappDigits ? `+${whatsappDigits}` : ''

/* ── 2. About ──────────────────────────────────────────────────────────────── */

export const aboutCopy =
  'Nouran builds identities that feel like a headline before you read a word. Brand systems, campaigns and print pieces are shaped by strategy first, then pushed until they are loud, precise and impossible to ignore.'

/** TODO: confirm these three numbers are true before launch. */
export const stats: Stat[] = [
  { value: 120, suffix: '+', label: 'Projects shipped' },
  { value: 45, suffix: '', label: 'Brands launched' },
  { value: 9, suffix: '', label: 'Years designing' },
]

/* ── 3. Projects (9 slots) ─────────────────────────────────────────────────── */

/**
 * EXAMPLE of a filled project — copy the shape, change the values:
 *
 *   {
 *     slug: 'cairo-coffee-rebrand',
 *     title: 'Cairo Coffee',
 *     client: 'Cairo Coffee Roasters',
 *     category: 'Brand Identity',
 *     year: '2025',
 *     role: 'Brand identity, packaging and art direction',
 *     summary: 'A warm, type-led identity for a specialty roaster.',
 *     brief: 'The roaster was opening a second branch and needed one identity that worked on cups, bags and the shopfront. I led the identity from naming direction to final print files.',
 *     challenge: 'Every specialty coffee brand in the area used the same kraft-paper look.',
 *     result: 'A flexible mark and colour system now used across both branches.',
 *     tags: ['Identity', 'Packaging', 'Typography'],
 *     image: '/work/cairo-coffee-rebrand/cover.jpg',
 *     imageAlt: 'Three coffee bags in cream and orange with the Cairo Coffee wordmark',
 *     gallery: [
 *       { src: '/work/cairo-coffee-rebrand/01.jpg', alt: 'Logo on a dark green background' },
 *       { src: '/work/cairo-coffee-rebrand/02.jpg', alt: 'Takeaway cups on a counter' },
 *     ],
 *   },
 */

/** A project as it is stored: the card size (`layout`) is added from its position. */
export type ProjectInput = Omit<Project, 'layout'>

export const defaultProjects: ProjectInput[] = [
  {
    slug: 'project-01',
    title: 'Project 01',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
  {
    slug: 'project-02',
    title: 'Project 02',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
  {
    slug: 'project-03',
    title: 'Project 03',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
  {
    slug: 'project-04',
    title: 'Project 04',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
  {
    slug: 'project-05',
    title: 'Project 05',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
  {
    slug: 'project-06',
    title: 'Project 06',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
  {
    slug: 'project-07',
    title: 'Project 07',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
  {
    slug: 'project-08',
    title: 'Project 08',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
  {
    slug: 'project-09',
    title: 'Project 09',
    client: 'Client name',
    category: 'Category',
    year: 'Year',
    role: 'Your role on this project, e.g. brand identity and art direction.',
    summary: 'One line about this project, shown on the card.',
    brief:
      'Short project brief: who the client is, what they asked for and what you made. Two to four sentences is enough.',
    challenge: '',
    result: '',
    tags: [],
    image: SLOT_COVER,
    imageAlt: '',
    behance: '',
    gallery: [
      { src: SLOT_COVER, alt: '' },
      { src: SLOT_COVER, alt: '' },
    ],
  },
]

/**
 * Card sizes by position (1st project, 2nd project, …).
 * Phones: one column. Tablets (md): two columns, first card full width.
 * Desktop (lg): the six-column editorial grid below.
 * Reorder the projects above to change which one gets the big card.
 */
export const PROJECT_LAYOUTS = [
  'md:col-span-2 lg:col-span-4 lg:row-span-2 lg:min-h-[30rem]',
  'lg:col-span-2 lg:row-span-2',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-4',
  'lg:col-span-2',
  'lg:col-span-3 lg:row-span-2',
  'lg:col-span-3',
  'lg:col-span-3',
]

export const projects: Project[] = defaultProjects.map((project, index) => ({
  ...project,
  layout: PROJECT_LAYOUTS[index % PROJECT_LAYOUTS.length],
}))

/** True while a project still uses the placeholder cover. */
export function isProjectSlot(project: Project) {
  return isSlotImage(project.image)
}

/* ── 4. Services ───────────────────────────────────────────────────────────── */

/**
 * `image` is optional decoration. While it points at a slot the site shows the
 * service as text only. Swap in a real project image when you have one.
 */
export const services: Service[] = [
  {
    title: 'Branding',
    description:
      'Identity systems built to be remembered: naming direction, colour, type and the rules that keep everything consistent.',
    deliverables: ['Brand strategy', 'Identity system', 'Guidelines'],
    image: SLOT_COVER,
  },
  {
    title: 'Logo Design',
    description:
      'Marks that work at 16 pixels and at billboard scale, drawn with enough character to carry a brand on their own.',
    deliverables: ['Primary mark', 'Variations', 'Icon set'],
    image: SLOT_COVER,
  },
  {
    title: 'Social Media',
    description:
      'Feed-stopping templates and campaign systems that stay on-brand across every format, from stories to carousels.',
    deliverables: ['Content templates', 'Campaign kits', 'Motion stills'],
    image: SLOT_COVER,
  },
  {
    title: 'Packaging',
    description:
      'Shelf-ready packaging that feels tactile and bold, designed from structure and finish through to the unboxing moment.',
    deliverables: ['Structural design', 'Label system', 'Print prep'],
    image: SLOT_COVER,
  },
  {
    title: 'Posters & Print',
    description:
      'Posters, flyers and editorial print with hard hierarchy, hand-cut type moments and colour that holds on paper.',
    deliverables: ['Poster series', 'Editorial layout', 'Print-ready files'],
    image: SLOT_COVER,
  },
  {
    title: 'Art Direction',
    description:
      'Direction for photography, video and campaigns: the references, palette, styling and rules that make a shoot look like one world.',
    deliverables: ['Creative direction', 'Moodboards', 'On-set guidance'],
    image: SLOT_COVER,
  },
]

/* ── 5. Process ────────────────────────────────────────────────────────────── */

export const processSteps: ProcessStep[] = [
  {
    title: 'Discover',
    description: 'Immersion in your story, your market and the people you want to reach. Interviews, audits and moodboards.',
  },
  {
    title: 'Concept',
    description: 'Big ideas, fast sketches and a single direction worth defending in the room.',
  },
  {
    title: 'Design',
    description: 'Systems built in layers: type, colour, motion and the applications that prove them.',
  },
  {
    title: 'Deliver',
    description: 'Production-ready files, living guidelines and a launch plan, handed over with a clean brief.',
  },
]

/* ── 6. Testimonials (3 slots) ─────────────────────────────────────────────── */

/**
 * Only use quotes real clients have agreed to publish.
 * A testimonial is an empty slot while `quote` is ''.
 * Remove a slot entirely if you have fewer than three; the whole section
 * hides itself if the list is empty.
 *
 * EXAMPLE:
 *   { quote: 'Working with Nouran made our launch look twice its size.', name: 'Sara Hassan', role: 'Founder, Cairo Coffee' },
 */
export const testimonials: Testimonial[] = [
  { quote: '', name: '', role: '' },
  { quote: '', name: '', role: '' },
  { quote: '', name: '', role: '' },
]

/** True while a testimonial has no real quote yet. */
export function isTestimonialSlot(testimonial: Testimonial) {
  return testimonial.quote.trim() === ''
}

/* ── Derived (do not edit) ─────────────────────────────────────────────────── */

export const marqueeWords = services.map((service) => service.title)
