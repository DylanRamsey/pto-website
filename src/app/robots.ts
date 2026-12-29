import type { MetadataRoute } from 'next'

// Only the production deployment may be indexed. Staging is a Vercel
// "preview" environment, and local dev has no VERCEL_ENV at all.
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== 'production') {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return { rules: { userAgent: '*', allow: '/', disallow: '/admin' } }
}
