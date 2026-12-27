import type { MetadataRoute } from 'next'
import { client } from '@/sanity/lib/client'
import { postsQuery } from '@/sanity/lib/queries'
import { SITE_URL, postUrl } from '@/lib/seo'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts: { slug?: { current?: string }; _updatedAt: string }[] = await client.fetch(postsQuery).catch(() => [])
  return [
    ...['', 'despre', 'servicii', 'blog', 'testimoniale', 'contact'].map((page) => ({ url: `${SITE_URL}/${page}` })),
    ...posts.filter((p) => p.slug?.current).map((p) => ({ url: postUrl(p.slug!.current!), lastModified: p._updatedAt })),
  ]
}
