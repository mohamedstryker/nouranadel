import type { MetadataRoute } from 'next'
import { getContent } from '@/lib/content-store'

// Lists the home page once the site address is set (dashboard → SEO).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site } = await getContent()
  if (!site.url) return []
  return [{ url: site.url.replace(/\/$/, ''), changeFrequency: 'monthly', priority: 1 }]
}
