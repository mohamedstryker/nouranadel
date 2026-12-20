'use client'

import { useRef, useState } from 'react'
import { LIMITS, emptyProject, videoEmbedUrl, type SiteContent, type SiteSettings } from '@/lib/content'
import { SLOT_COVER, SLOT_PORTRAIT, isSlotImage, type ProjectImage, type ProjectInput } from '@/lib/portfolio-data'
import {
  AddButton,
  Card,
  CommaListField,
  ImageField,
  ItemControls,
  SectionIntro,
  TextArea,
  TextField,
  moveItem,
  removeItem,
  replaceItem,
  smallButtonClass,
  uploadImage,
  uploadVideo,
  ACCEPTED_VIDEOS,
} from './fields'

/* One form per tab of the dashboard. Each gets the whole content document and
   a function to replace it; nothing is saved until "Save changes" is pressed. */

export type SectionProps = {
  content: SiteContent
  onChange: (content: SiteContent) => void
}

function useSite({ content, onChange }: SectionProps) {
  const patchSite = (patch: Partial<SiteSettings>) => onChange({ ...content, site: { ...content.site, ...patch } })
  return { site: content.site, patchSite }
}

/* ── Profile ───────────────────────────────────────────────────────────────── */

export function ProfileSection(props: SectionProps) {
  const { site, patchSite } = useSite(props)

  return (
    <div>
      <SectionIntro title="Profile">
        Your name, your photo and the first thing visitors read at the top of the site.
      </SectionIntro>

      <div className="grid gap-6">
        <Card title="Name and title">
          <TextField label="Name" hint="Shown in huge letters at the top of the site." value={site.name} onChange={(name) => patchSite({ name })} maxLength={80} />
          <TextField label="Job title" value={site.jobTitle} onChange={(jobTitle) => patchSite({ jobTitle })} placeholder="Graphic Designer" maxLength={80} />
          <TextArea
            label="Short intro"
            hint="One sentence in the card under your name."
            value={site.heroIntro}
            onChange={(heroIntro) => patchSite({ heroIntro })}
            rows={3}
            maxLength={300}
          />
          <CommaListField
            label="Specialities"
            hint="These rotate one at a time in the card under your name. Separate them with commas."
            value={site.roles}
            onChange={(roles) => patchSite({ roles })}
            placeholder="Brand Identity, Visual Storytelling, Art Direction"
          />
        </Card>

        <Card title="Photo">
          <ImageField
            label="Portrait"
            hint="Shown in the About section. A vertical photo works best (about 4:5)."
            src={site.portrait.src}
            slot={SLOT_PORTRAIT}
            aspect="aspect-[4/5]"
            onChange={(src) => patchSite({ portrait: { ...site.portrait, src } })}
          />
          <TextField
            label="Photo description"
            hint="A few words for people who cannot see the photo."
            value={site.portrait.alt}
            onChange={(alt) => patchSite({ portrait: { ...site.portrait, alt } })}
            maxLength={200}
          />
        </Card>
      </div>
    </div>
  )
}

/* ── About ─────────────────────────────────────────────────────────────────── */

export function AboutSection({ content, onChange }: SectionProps) {
  const { stats } = content
  const setStats = (next: typeof stats) => onChange({ ...content, stats: next })

  return (
    <div>
      <SectionIntro title="About">The paragraph about you, and the numbers shown under it.</SectionIntro>

      <div className="grid gap-6">
        <Card title="About text">
          <TextArea
            label="Paragraph"
            value={content.aboutCopy}
            onChange={(aboutCopy) => onChange({ ...content, aboutCopy })}
            rows={6}
            maxLength={1200}
          />
        </Card>

        <Card title="Numbers">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Three short facts work best, for example “120+ Projects shipped”. Only use numbers that are true.
          </p>
          {stats.map((stat, index) => (
            <div key={index} className="grid gap-4 border-t border-foreground/10 pt-5 first:border-t-0 first:pt-0 sm:grid-cols-[7rem_5rem_1fr]">
              <TextField
                label="Number"
                inputMode="numeric"
                value={String(stat.value)}
                onChange={(value) => setStats(replaceItem(stats, index, { value: Number(value.replace(/\D/g, '')) || 0 }))}
              />
              <TextField label="After it" value={stat.suffix} placeholder="+" maxLength={4} onChange={(suffix) => setStats(replaceItem(stats, index, { suffix }))} />
              <TextField label="Label" value={stat.label} maxLength={40} onChange={(label) => setStats(replaceItem(stats, index, { label }))} />
              <div className="sm:col-span-3">
                <ItemControls index={index} count={stats.length} noun="number" onMove={(to) => setStats(moveItem(stats, index, to))} onRemove={() => setStats(removeItem(stats, index))} />
              </div>
            </div>
          ))}
          <AddButton disabled={stats.length >= LIMITS.stats} onClick={() => setStats([...stats, { value: 0, suffix: '', label: '' }])}>
            Add a number
          </AddButton>
        </Card>
      </div>
    </div>
  )
}

/* ── Projects ──────────────────────────────────────────────────────────────── */

function GalleryEditor({ gallery, onChange }: { gallery: ProjectImage[]; onChange: (gallery: ProjectImage[]) => void }) {
  const imageInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)
  const [progress, setProgress] = useState('')
  const [error, setError] = useState('')
  const [linkDraft, setLinkDraft] = useState('')
  const room = LIMITS.gallery - gallery.length

  async function addFiles(files: FileList | null, kind: 'image' | 'video') {
    if (!files || files.length === 0) return
    const chosen = Array.from(files).slice(0, room)
    const added: ProjectImage[] = []
    setError('')

    try {
      for (const [index, file] of chosen.entries()) {
        const count = `${index + 1} of ${chosen.length}`
        if (kind === 'video') {
          setProgress(`Uploading video ${count}… 0%`)
          const src = await uploadVideo(file, (percent) => setProgress(`Uploading video ${count}… ${percent}%`))
          added.push({ kind: 'video', src, alt: '' })
        } else {
          setProgress(`Uploading image ${count}…`)
          added.push({ kind: 'image', src: await uploadImage(file), alt: '' })
        }
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'An upload failed. Try again.')
    } finally {
      // Keep whatever did upload, even if a later file failed.
      if (added.length > 0) onChange([...gallery, ...added])
      setProgress('')
      if (imageInputRef.current) imageInputRef.current.value = ''
      if (videoInputRef.current) videoInputRef.current.value = ''
    }
  }

  function addLink() {
    const src = videoEmbedUrl(linkDraft)
    if (!src) {
      setError('Paste a YouTube or Vimeo video link, for example https://youtu.be/… or https://vimeo.com/…')
      return
    }
    setError('')
    setLinkDraft('')
    onChange([...gallery, { kind: 'embed', src, alt: '' }])
  }

  const nounFor = (item: ProjectImage) => (item.kind === 'video' || item.kind === 'embed' ? 'video' : 'image')

  return (
    <div>
      <p className="text-sm font-semibold text-foreground">Case study images and videos</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        Shown full size when someone opens the project, in this order. Add images, upload video files (MP4, WebM or MOV,
        up to 50 MB), or paste a YouTube / Vimeo link for longer videos.
      </p>

      <ul className="mt-3 grid gap-3">
        {gallery.map((item, index) => (
          <li key={index} className="flex flex-col gap-3 rounded-xl border border-foreground/10 p-3 sm:flex-row sm:items-center">
            <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg border border-foreground/15 bg-black sm:w-36">
              {item.kind === 'video' ? (
                <video src={`${item.src}#t=0.1`} muted playsInline preload="metadata" className="absolute inset-0 size-full object-cover" />
              ) : item.kind === 'embed' ? (
                <span className="absolute inset-0 grid place-items-center px-2 text-center text-xs uppercase tracking-[0.14em] text-lime">
                  {item.src.includes('vimeo') ? 'Vimeo video' : 'YouTube video'}
                </span>
              ) : isSlotImage(item.src) ? (
                <span className="absolute inset-0 grid place-items-center text-xs uppercase tracking-[0.14em] text-lime">Empty</span>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.src} alt="" className="absolute inset-0 size-full object-cover" />
              )}
              {item.kind !== 'image' && item.kind !== undefined && (
                <span className="absolute left-1.5 top-1.5 rounded bg-background/85 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-foreground">
                  Video
                </span>
              )}
            </div>
            <div className="grid min-w-0 flex-1 gap-3">
              <TextField
                label={`${nounFor(item) === 'video' ? 'Video' : 'Image'} ${index + 1} description`}
                value={item.alt}
                placeholder={nounFor(item) === 'video' ? 'What the video shows' : 'What is in the picture'}
                maxLength={200}
                onChange={(alt) => onChange(replaceItem(gallery, index, { alt }))}
              />
              <ItemControls index={index} count={gallery.length} noun={nounFor(item)} onMove={(to) => onChange(moveItem(gallery, index, to))} onRemove={() => onChange(removeItem(gallery, index))} />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <input
          ref={imageInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => addFiles(event.target.files, 'image')}
        />
        <input
          ref={videoInputRef}
          type="file"
          accept={ACCEPTED_VIDEOS}
          multiple
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => addFiles(event.target.files, 'video')}
        />
        <AddButton disabled={Boolean(progress) || room <= 0} onClick={() => imageInputRef.current?.click()}>
          Add images
        </AddButton>
        <AddButton disabled={Boolean(progress) || room <= 0} onClick={() => videoInputRef.current?.click()}>
          Add videos
        </AddButton>
        {progress && (
          <p role="status" className="text-sm text-muted-foreground">
            {progress}
          </p>
        )}
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <TextField
            label="YouTube or Vimeo link"
            value={linkDraft}
            placeholder="https://youtu.be/… or https://vimeo.com/…"
            maxLength={400}
            onChange={setLinkDraft}
          />
        </div>
        <AddButton disabled={!linkDraft.trim() || room <= 0} onClick={addLink}>
          Add video link
        </AddButton>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm text-pink">
          {error}
        </p>
      )}
    </div>
  )
}

function ProjectEditor({ project, onPatch }: { project: ProjectInput; onPatch: (patch: Partial<ProjectInput>) => void }) {
  return (
    <div className="grid gap-5">
      <ImageField
        label="Cover image"
        hint="Shown on the project card and at the top of the case study, at its own size (any shape works, nothing is cropped). A project without a cover shows as an empty slot on the site."
        src={project.image}
        slot={SLOT_COVER}
        onChange={(image) => onPatch({ image })}
      />
      <TextField label="Cover description" hint="A few words for people who cannot see the image." value={project.imageAlt} maxLength={200} onChange={(imageAlt) => onPatch({ imageAlt })} />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Project title" value={project.title} maxLength={120} onChange={(title) => onPatch({ title })} />
        <TextField label="Client" value={project.client} maxLength={120} onChange={(client) => onPatch({ client })} />
        <TextField label="Category" value={project.category} placeholder="Brand Identity" maxLength={60} onChange={(category) => onPatch({ category })} />
        <TextField label="Year" value={project.year} placeholder="2026" maxLength={20} onChange={(year) => onPatch({ year })} />
      </div>

      <TextField label="Your role" value={project.role} placeholder="Brand identity, packaging and art direction" maxLength={200} onChange={(role) => onPatch({ role })} />
      <TextField label="One-line summary" hint="Shown on the card in the grid." value={project.summary} maxLength={200} onChange={(summary) => onPatch({ summary })} />
      <TextArea label="Brief" hint="Two to four sentences: who the client is, what they asked for, what you made." value={project.brief} rows={5} maxLength={1500} onChange={(brief) => onPatch({ brief })} />
      <TextArea label="Challenge (optional)" hint="Leave empty to hide this block." value={project.challenge} rows={3} maxLength={1500} onChange={(challenge) => onPatch({ challenge })} />
      <TextArea label="Result (optional)" hint="Leave empty to hide this block." value={project.result} rows={3} maxLength={1500} onChange={(result) => onPatch({ result })} />
      <TextField
        label="Behance link (optional)"
        hint="Adds a “View on Behance” button to the case study. Leave empty to hide it."
        type="url"
        inputMode="url"
        value={project.behance}
        placeholder="https://www.behance.net/gallery/…"
        maxLength={400}
        onChange={(behance) => onPatch({ behance })}
      />
      <CommaListField label="Tags" hint="Separate with commas." value={project.tags} placeholder="Identity, Packaging, Typography" onChange={(tags) => onPatch({ tags })} />

      <GalleryEditor gallery={project.gallery} onChange={(gallery) => onPatch({ gallery })} />
    </div>
  )
}

export function ProjectsSection({ content, onChange }: SectionProps) {
  const { projects } = content
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const setProjects = (next: ProjectInput[]) => onChange({ ...content, projects: next })

  return (
    <div>
      <SectionIntro title="Projects">
        Your work. Projects show in this order on the site (left to right, top to bottom), so put your best one first.
        Use the arrows to change the order.
      </SectionIntro>

      <div className="grid gap-4">
        {projects.map((project, index) => {
          const isOpen = openIndex === index
          const hasCover = !isSlotImage(project.image)

          return (
            <div key={index} className="rounded-2xl border border-foreground/15 bg-foreground/[0.02]">
              <div className="flex flex-wrap items-center gap-3 p-4 md:p-5">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-foreground/15 bg-black">
                  {hasCover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={project.image} alt="" className="absolute inset-0 size-full object-cover" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-lg uppercase tracking-[-0.01em]">
                    <span className="text-muted-foreground">{String(index + 1).padStart(2, '0')}</span> {project.title || 'Untitled project'}
                  </p>
                  <p className={`text-xs uppercase tracking-[0.12em] ${hasCover ? 'text-muted-foreground' : 'text-lime'}`}>
                    {hasCover ? project.category || 'No category' : 'No cover yet — shows as an empty slot'}
                  </p>
                </div>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className={`${smallButtonClass} ${isOpen ? 'border-lime text-lime' : ''}`}
                >
                  {isOpen ? 'Close' : 'Edit'}
                </button>
              </div>

              <div className="border-t border-foreground/10 px-4 py-3 md:px-5">
                <ItemControls
                  index={index}
                  count={projects.length}
                  noun="project"
                  onMove={(to) => {
                    setProjects(moveItem(projects, index, to))
                    if (isOpen) setOpenIndex(to)
                    else if (openIndex === to) setOpenIndex(index)
                  }}
                  onRemove={() => {
                    setProjects(removeItem(projects, index))
                    setOpenIndex(null)
                  }}
                />
              </div>

              {isOpen && (
                <div className="border-t border-foreground/10 p-4 md:p-6">
                  <ProjectEditor project={project} onPatch={(patch) => setProjects(replaceItem(projects, index, patch))} />
                </div>
              )}
            </div>
          )
        })}

        <AddButton
          disabled={projects.length >= LIMITS.projects}
          onClick={() => {
            setProjects([...projects, emptyProject(projects.length + 1)])
            setOpenIndex(projects.length)
          }}
        >
          Add project
        </AddButton>
      </div>
    </div>
  )
}

/* ── Services ──────────────────────────────────────────────────────────────── */

export function ServicesSection({ content, onChange }: SectionProps) {
  const { services } = content
  const setServices = (next: typeof services) => onChange({ ...content, services: next })

  return (
    <div>
      <SectionIntro title="Services">
        What you offer. The titles also run across the moving band under the top of the site.
      </SectionIntro>

      <div className="grid gap-4">
        {services.map((service, index) => (
          <Card
            key={index}
            title={service.title || 'Untitled service'}
            actions={<ItemControls index={index} count={services.length} noun="service" onMove={(to) => setServices(moveItem(services, index, to))} onRemove={() => setServices(removeItem(services, index))} />}
          >
            <TextField label="Title" value={service.title} maxLength={60} onChange={(title) => setServices(replaceItem(services, index, { title }))} />
            <TextArea label="Description" value={service.description} rows={3} maxLength={500} onChange={(description) => setServices(replaceItem(services, index, { description }))} />
            <CommaListField
              label="What the client gets"
              hint="Separate with commas."
              value={service.deliverables}
              placeholder="Brand strategy, Identity system, Guidelines"
              onChange={(deliverables) => setServices(replaceItem(services, index, { deliverables }))}
            />
            <ImageField
              label="Image (optional)"
              hint="Appears next to the service when it is opened. Leave empty for text only."
              src={service.image}
              slot={SLOT_COVER}
              onChange={(image) => setServices(replaceItem(services, index, { image }))}
            />
          </Card>
        ))}

        <AddButton
          disabled={services.length >= LIMITS.services}
          onClick={() => setServices([...services, { title: 'New service', description: '', deliverables: [], image: SLOT_COVER }])}
        >
          Add service
        </AddButton>
      </div>
    </div>
  )
}

/* ── Process ───────────────────────────────────────────────────────────────── */

export function ProcessSection({ content, onChange }: SectionProps) {
  const { processSteps } = content
  const setSteps = (next: typeof processSteps) => onChange({ ...content, processSteps: next })

  return (
    <div>
      <SectionIntro title="Process">The steps you take a client through, in order. Four is a good number.</SectionIntro>

      <div className="grid gap-4">
        {processSteps.map((step, index) => (
          <Card
            key={index}
            title={`${String(index + 1).padStart(2, '0')} ${step.title || 'Untitled step'}`}
            actions={<ItemControls index={index} count={processSteps.length} noun="step" onMove={(to) => setSteps(moveItem(processSteps, index, to))} onRemove={() => setSteps(removeItem(processSteps, index))} />}
          >
            <TextField label="Step name" value={step.title} maxLength={40} onChange={(title) => setSteps(replaceItem(processSteps, index, { title }))} />
            <TextArea label="What happens" value={step.description} rows={3} maxLength={400} onChange={(description) => setSteps(replaceItem(processSteps, index, { description }))} />
          </Card>
        ))}

        <AddButton disabled={processSteps.length >= LIMITS.processSteps} onClick={() => setSteps([...processSteps, { title: 'New step', description: '' }])}>
          Add step
        </AddButton>
      </div>
    </div>
  )
}

/* ── Testimonials ──────────────────────────────────────────────────────────── */

export function TestimonialsSection({ content, onChange }: SectionProps) {
  const { testimonials } = content
  const setTestimonials = (next: typeof testimonials) => onChange({ ...content, testimonials: next })

  return (
    <div>
      <SectionIntro title="Testimonials">
        Quotes from clients. Only use words a real client agreed to publish. A card with an empty quote shows as an
        empty slot; remove every card to hide the whole section.
      </SectionIntro>

      <div className="grid gap-4">
        {testimonials.map((testimonial, index) => (
          <Card
            key={index}
            title={testimonial.name || `Testimonial ${index + 1}`}
            actions={<ItemControls index={index} count={testimonials.length} noun="testimonial" onMove={(to) => setTestimonials(moveItem(testimonials, index, to))} onRemove={() => setTestimonials(removeItem(testimonials, index))} />}
          >
            <TextArea label="Quote" value={testimonial.quote} rows={4} maxLength={600} onChange={(quote) => setTestimonials(replaceItem(testimonials, index, { quote }))} />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Client name" value={testimonial.name} maxLength={80} onChange={(name) => setTestimonials(replaceItem(testimonials, index, { name }))} />
              <TextField label="Role and company" value={testimonial.role} placeholder="Founder, Cairo Coffee" maxLength={120} onChange={(role) => setTestimonials(replaceItem(testimonials, index, { role }))} />
            </div>
          </Card>
        ))}

        <AddButton disabled={testimonials.length >= LIMITS.testimonials} onClick={() => setTestimonials([...testimonials, { quote: '', name: '', role: '' }])}>
          Add testimonial
        </AddButton>
      </div>
    </div>
  )
}

/* ── Contact ───────────────────────────────────────────────────────────────── */

export function ContactSection(props: SectionProps) {
  const { site, patchSite } = useSite(props)
  const { socials } = site
  const setSocials = (next: typeof socials) => patchSite({ socials: next })

  return (
    <div>
      <SectionIntro title="Contact and social">
        How clients reach you. Anything left empty shows on the site as an empty slot, so fill in or remove what you do
        not use.
      </SectionIntro>

      <div className="grid gap-6">
        <Card title="Contact details">
          <TextField label="Email" type="email" inputMode="email" value={site.email} placeholder="hello@yourdomain.com" maxLength={120} onChange={(email) => patchSite({ email })} />
          <TextField
            label="WhatsApp number"
            hint="Digits only, starting with the country code. Egypt example: 201001234567"
            type="tel"
            inputMode="numeric"
            value={site.whatsapp}
            placeholder="201001234567"
            maxLength={30}
            onChange={(whatsapp) => patchSite({ whatsapp: whatsapp.replace(/\D/g, '') })}
          />
          <TextArea
            label="WhatsApp opening message"
            hint="Already typed in for the client when they open the chat."
            value={site.whatsappMessage}
            rows={2}
            maxLength={300}
            onChange={(whatsappMessage) => patchSite({ whatsappMessage })}
          />
        </Card>

        <Card title="Social links">
          {socials.map((social, index) => (
            <div key={index} className="grid gap-4 border-t border-foreground/10 pt-5 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]">
              <TextField label="Name" value={social.label} placeholder="Instagram" maxLength={40} onChange={(label) => setSocials(replaceItem(socials, index, { label }))} />
              <TextField
                label="Link"
                type="url"
                inputMode="url"
                value={social.href}
                placeholder="https://instagram.com/yourname"
                maxLength={400}
                onChange={(href) => setSocials(replaceItem(socials, index, { href }))}
              />
              <div className="sm:col-span-2">
                <ItemControls index={index} count={socials.length} noun="link" onMove={(to) => setSocials(moveItem(socials, index, to))} onRemove={() => setSocials(removeItem(socials, index))} />
              </div>
            </div>
          ))}
          <AddButton disabled={socials.length >= LIMITS.socials} onClick={() => setSocials([...socials, { label: '', href: '' }])}>
            Add link
          </AddButton>
        </Card>
      </div>
    </div>
  )
}

/* ── SEO ───────────────────────────────────────────────────────────────────── */

export function SeoSection(props: SectionProps) {
  const { site, patchSite } = useSite(props)

  return (
    <div>
      <SectionIntro title="Google and sharing">
        What appears in Google results and when the site link is shared on WhatsApp or social media.
      </SectionIntro>

      <Card>
        <TextField
          label="Site address"
          hint="The site's official address. Google and share previews use it. (The site's settings can lock it, so a typo here never sends Google to the wrong place.)"
          type="url"
          inputMode="url"
          value={site.url}
          placeholder="https://www.nouranadel.art"
          onChange={(url) => patchSite({ url })}
        />
        <TextField label="Title" hint="The browser tab and the blue link in Google." value={site.seoTitle} maxLength={120} onChange={(seoTitle) => patchSite({ seoTitle })} />
        <TextArea label="Description" hint="The grey text under the link in Google. About 160 characters reads best." value={site.seoDescription} rows={3} maxLength={300} onChange={(seoDescription) => patchSite({ seoDescription })} />
      </Card>
    </div>
  )
}
