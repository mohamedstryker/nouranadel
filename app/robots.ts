import type { MetadataRoute } from 'next'
import { getContent } from '@/lib/content-store'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { site } = await getContent()

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // The dashboard and the alternative design concepts: kept out of search results.
      disallow: ['/admin', '/api/', '/editorial', '/kinetic', '/risograph', '/tactile'],
    },
    ...(site.url ? { sitemap: `${site.url.replace(/\/$/, '')}/sitemap.xml` } : {}),
  }
}
