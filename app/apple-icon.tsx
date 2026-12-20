import { ImageResponse } from 'next/og'

// Home-screen icon for iPhone/iPad, matching app/icon.svg.
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#050505',
          fontFamily: 'sans-serif',
          fontSize: 120,
          fontWeight: 800,
        }}
      >
        <div
          style={{
            display: 'flex',
            backgroundImage: 'linear-gradient(135deg, #ff3da5, #d62ad0 50%, #a55cff)',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          N
        </div>
        <div style={{ width: 22, height: 22, borderRadius: 22, backgroundColor: '#c6ff00', marginTop: 62, marginLeft: 6 }} />
      </div>
    ),
    size,
  )
}
