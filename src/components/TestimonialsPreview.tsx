'use client'

import { useEffect, useState } from 'react'

type Testimonial = {
  _id: string
  name: string
  text: string
  relation?: string
  rating?: number
}

export default function TestimonialsPreview({ testimonials }: { testimonials: Testimonial[] }) {
  const [picked, setPicked] = useState<Testimonial[]>([])

  useEffect(() => {
    // Picked in the browser: a random choice made on the server wouldn't match the page's first render.
    const frame = requestAnimationFrame(() => {
      const pool = testimonials.filter((t) => t.text.length <= 200)
      const shuffled = [...pool].sort(() => Math.random() - 0.5)
      setPicked(shuffled.slice(0, 3))
    })
    return () => cancelAnimationFrame(frame)
  }, [testimonials])

  if (picked.length === 0) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {picked.map((t) => (
        <div key={t._id} className="bg-white rounded-3xl p-6 sm:p-7 hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
          <div className="text-purple text-4xl font-bold leading-none mb-3">&ldquo;</div>
          <p className="text-navy/70 mb-5 leading-relaxed text-sm">{t.text}</p>
          <div>
            <p className="font-semibold text-navy">{t.name}</p>
            {t.relation && <p className="text-navy/50 text-xs">{t.relation}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
