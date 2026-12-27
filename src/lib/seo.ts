export const SITE_URL = 'https://kidokinetiq.ro'

/** A blog article's address. */
export const postUrl = (slug: string) => `${SITE_URL}/blog/${encodeURIComponent(slug)}`

/** Structured data for search engines, as the text of a <script type="application/ld+json">; `<` is escaped so no
 *  text from Sanity can close the tag. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') })

/** The practice. Only facts shown on the site (contact page, footer). */
export const practice = {
  '@type': 'MedicalBusiness',
  '@id': `${SITE_URL}/#practice`,
  name: 'Kidokinetiq',
  description: 'Recuperare și profilaxie pediatrică și perinatală — terapii motrice, acvatice și complementare în confortul propriului cămin.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  telephone: '+40756878820',
  email: 'kidokinetiq.contact@gmail.com',
  areaServed: [{ '@type': 'City', name: 'Arad' }, { '@type': 'City', name: 'Timișoara' }],
  sameAs: ['https://www.facebook.com/kidokinetiq', 'https://www.instagram.com/kidokinetiq/'],
}
