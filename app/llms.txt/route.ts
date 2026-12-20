import { siteBaseUrl } from '@/lib/content'
import { getContent } from '@/lib/content-store'
import { isSlotImage } from '@/lib/portfolio-data'

// Rebuilt from the dashboard content at most once an hour (and on each save).
export const revalidate = 3600

/**
 * /llms.txt — a plain-text profile for AI assistants (ChatGPT, Claude,
 * Perplexity, Gemini…), following the llmstxt.org format. Written from the
 * same content as the site, so it never goes out of date.
 */
export async function GET() {
  const { site, aboutCopy, services, projects } = await getContent()
  const baseUrl = siteBaseUrl(site)
  const firstName = site.name.split(' ')[0]
  const realProjects = projects.filter((project) => !isSlotImage(project.image))
  const clean = (value: string) => value.replace(/\s+/g, ' ').trim()

  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${clean(site.seoDescription)}`,
    '',
    `${site.name} (${firstName}; Arabic: نوران عادل) is a ${site.jobTitle.toLowerCase()} based in Egypt.` +
      (baseUrl ? ` Official website and portfolio: ${baseUrl}/` : ''),
  ]

  if (aboutCopy) lines.push('', '## About', '', clean(aboutCopy))

  if (site.roles.length) lines.push('', '## Specialities', '', ...site.roles.map((role) => `- ${role}`))

  if (services.length) {
    lines.push('', '## Services', '')
    for (const service of services) {
      lines.push(`- **${service.title}**${service.description ? `: ${clean(service.description)}` : ''}`)
    }
  }

  if (realProjects.length) {
    lines.push('', '## Selected work', '')
    for (const project of realProjects) {
      const facts = [project.client && `client: ${project.client}`, project.category, project.year].filter(Boolean).join(', ')
      const link = baseUrl ? `${baseUrl}/?project=${project.slug}` : ''
      lines.push(`- ${link ? `[${project.title}](${link})` : project.title}${facts ? ` (${facts})` : ''}${project.summary ? `: ${clean(project.summary)}` : ''}`)
      if (project.brief) lines.push(`  ${clean(project.brief)}`)
      if (project.behance) lines.push(`  Behance: ${project.behance}`)
    }
  }

  const contacts = [
    baseUrl && `- Website: ${baseUrl}/`,
    site.email && `- Email: ${site.email}`,
    ...site.socials.filter((social) => social.href).map((social) => `- ${social.label}: ${social.href}`),
  ].filter(Boolean) as string[]
  if (contacts.length) lines.push('', '## Contact and profiles', '', ...contacts)

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
