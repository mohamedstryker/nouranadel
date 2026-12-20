import OpengraphImage from './opengraph-image'
import { site } from '@/lib/portfolio-data'

// Same picture as the Open Graph image, exposed as twitter:image.
export const alt = `${site.name} — ${site.jobTitle} portfolio`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default OpengraphImage
