import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

// The studio and the patients' pages aren't blocked here: they say noindex themselves, which search engines must be
// able to read.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }
}
