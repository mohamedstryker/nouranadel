/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Image optimisation is ON: Next.js resizes every photo to the visitor's
    // screen and serves AVIF/WebP, so a 2 MB upload reaches a phone as ~100 KB.
    // (This was previously `unoptimized: true`, which shipped the full files.)
    formats: ['image/avif', 'image/webp'],
    // Images uploaded from the dashboard live in Supabase Storage.
    remotePatterns: [{ protocol: 'https', hostname: '*.supabase.co', pathname: '/storage/v1/object/public/**' }],
  },
}

export default nextConfig
