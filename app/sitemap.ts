import type { MetadataRoute } from 'next'
import { siteBaseUrl } from '@/lib/content'
import { getContent } from '@/lib/content-store'

/** The home page, plus llms.txt (the plain-text profile for AI assistants). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site, projects } = await getContent()
  const baseUrl = siteBaseUrl(site)
  if (!baseUrl) return []

  const home = {
    url: `${baseUrl}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 1,
    // Project covers, so they can show in Google Images under Nouran's name.
    images: projects
      .map((project) => project.image)
      .filter((src) => /^https:\/\//.test(src))
      .slice(0, 50),
  }
  return [home, { url: `${baseUrl}/llms.txt`, changeFrequency: 'monthly', priority: 0.3 }]
}
