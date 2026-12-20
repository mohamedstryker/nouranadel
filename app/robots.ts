import type { MetadataRoute } from 'next'
import { siteBaseUrl } from '@/lib/content'
import { getContent } from '@/lib/content-store'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { site } = await getContent()
  const baseUrl = siteBaseUrl(site)

  return {
    // Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini…)
    // are all welcome on the public site.
    rules: {
      userAgent: '*',
      allow: '/',
      // The dashboard and the alternative design concepts: kept out of search results.
      disallow: ['/admin', '/api/', '/editorial', '/kinetic', '/risograph', '/tactile'],
    },
    ...(baseUrl ? { sitemap: `${baseUrl}/sitemap.xml`, host: baseUrl } : {}),
  }
}
