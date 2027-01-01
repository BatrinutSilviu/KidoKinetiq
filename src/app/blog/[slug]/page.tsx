import { cache } from 'react'
import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { postBySlugQuery, postsQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import { PortableText, toPlainText } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE_URL, jsonLd, postUrl, practice } from '@/lib/seo'

export const revalidate = 60

export async function generateStaticParams() {
  const posts = await client.fetch(postsQuery).catch(() => [])
  return posts.map((p: { slug: { current: string } }) => ({ slug: p.slug.current }))
}

// Read once per request, for both the page and its metadata.
const getPost = cache((slug: string) => client.fetch(postBySlugQuery, { slug }).catch(() => null))

type Props = { params: Promise<{ slug: string }> }
type Post = { title: string; excerpt?: string; body?: Parameters<typeof toPlainText>[0]; mainImage?: unknown }

/** The article's summary, or the start of its text, cut at a word to about what search results show. */
function summary(post: Post) {
  const text = (post.excerpt || toPlainText(post.body ?? [])).replace(/\s+/g, ' ').trim()
  return text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, '')}…`
}
const previewImage = (post: Post) => (post.mainImage ? urlFor(post.mainImage).width(1200).height(630).url() : `${SITE_URL}/logo.png`)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  const url = postUrl(slug)
  return {
    title: `${post.title} — Kidokinetiq`,
    description: summary(post) || undefined,
    alternates: { canonical: url },
    openGraph: { type: 'article', locale: 'ro_RO', siteName: 'Kidokinetiq', url, images: [previewImage(post)], publishedTime: post.publishedAt },
    twitter: { card: post.mainImage ? 'summary_large_image' : 'summary' },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return notFound()

  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-6 py-8 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        '@type': 'BlogPosting', headline: post.title, description: summary(post), image: previewImage(post), inLanguage: 'ro',
        datePublished: post.publishedAt, dateModified: post._updatedAt, mainEntityOfPage: postUrl(slug),
        publisher: { '@type': 'Organization', name: practice.name, logo: practice.logo, url: practice.url },
      })} />
      <Link href="/blog" className="inline-flex items-center gap-2 text-navy font-semibold hover:text-teal transition-colors py-2.5 mb-4 sm:mb-8">
        ← Înapoi la blog
      </Link>

      {post.categories && post.categories.length > 0 && (
        <div className="flex gap-2 flex-wrap mb-4">
          {post.categories.map((c: string) => (
            <span key={c} className="bg-purple-soft text-navy font-semibold text-xs px-3 py-1 rounded-full">
              {c}
            </span>
          ))}
        </div>
      )}

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-4 leading-tight">{post.title}</h1>

      <time className="text-navy/40 text-sm font-medium block mb-6 sm:mb-10">
        {new Date(post.publishedAt).toLocaleDateString('ro-RO', { year: 'numeric', month: 'long', day: 'numeric' })}
      </time>

      {post.mainImage && (
        <div className="relative w-full h-56 sm:h-72 md:h-96 rounded-3xl overflow-hidden mb-8 sm:mb-12">
          <Image src={urlFor(post.mainImage).width(900).height(500).url()} alt={post.title} fill sizes="(max-width: 767px) 100vw, 720px" className="object-cover" />
        </div>
      )}

      <div className="prose sm:prose-lg max-w-none break-words prose-headings:font-bold prose-headings:text-navy prose-p:text-navy/70 prose-a:text-teal">
        <PortableText value={post.body} />
      </div>
    </article>
  )
}
