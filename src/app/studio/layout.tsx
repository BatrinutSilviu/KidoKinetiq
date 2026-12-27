import type { Metadata } from 'next'

// The content editor stays out of search results.
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children
}
