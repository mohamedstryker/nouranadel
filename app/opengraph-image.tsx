import { ImageResponse } from 'next/og'
import { getContent } from '@/lib/content-store'
import { site as defaultSite } from '@/lib/portfolio-data'

/**
 * The 1200×630 preview shown when the site is shared (WhatsApp, LinkedIn, X…).
 * It is drawn from code so it always matches the saved name and job title. To use a designed image instead, delete this file and
 * add `opengraph-image.png` (1200×630) to this folder.
 */
export const alt = `${defaultSite.name} — ${defaultSite.jobTitle} portfolio`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const { site } = await getContent()
  const [firstName, ...rest] = site.name.split(' ')
  const lastName = rest.join(' ')

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          backgroundColor: '#050505',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(123,47,247,0.55), transparent 45%), radial-gradient(circle at 70% 95%, rgba(255,61,165,0.35), transparent 40%)',
          color: '#f5f2f8',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 26, letterSpacing: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 16, height: 16, borderRadius: 16, backgroundColor: '#c6ff00', marginRight: 16 }} />
            {site.jobTitle.toUpperCase()}
          </div>
          <div style={{ display: 'flex', color: '#cfc9da' }}>PORTFOLIO</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 190, fontWeight: 800, lineHeight: 0.86, letterSpacing: -8 }}>
          <div style={{ display: 'flex' }}>{firstName.toUpperCase()}</div>
          <div
            style={{
              display: 'flex',
              backgroundImage: 'linear-gradient(100deg, #ff3da5, #d62ad0 50%, #a55cff)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {lastName.toUpperCase()}
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 30, color: '#cfc9da' }}>
          Brand identity · Packaging · Posters · Art direction
        </div>
      </div>
    ),
    size,
  )
}
