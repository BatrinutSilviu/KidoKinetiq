'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Acasă' },
  { href: '/despre', label: 'Despre' },
  { href: '/servicii', label: 'Servicii' },
  { href: '/blog', label: 'Blog' },
  { href: '/testimoniale', label: 'Testimoniale' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Gradient accent line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-purple via-teal to-navy" />

      {/* Desktop logo + tagline row */}
      <div className="bg-white px-6 py-3 hidden md:flex items-center justify-center">
        <Link href="/" className="flex flex-col items-center group">
          <Image
            src="/logo.png"
            alt="Kidokinetiq"
            width={110}
            height={110}
            className="group-hover:scale-105 transition-transform duration-200 drop-shadow-sm"
            loading="eager"
          />
          <span className="-mt-3 text-[13px] font-bold text-navy/60 uppercase tracking-[0.22em]">
            Pași Mici · Victorii Mari
          </span>
        </Link>
      </div>

      {/* Desktop nav */}
      <nav className="bg-navy hidden md:block">
        <div className="flex items-center justify-center gap-1 lg:gap-2 h-13 px-3 lg:px-6">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-white font-semibold text-base px-3 lg:px-5 py-2.5 rounded-lg hover:bg-white/10 transition-all"
            >
              {l.label}
            </Link>
          ))}
          <span className="w-px h-5 bg-white/20 mx-2" />
          <Link
            href="/contact"
            className="bg-teal text-navy font-bold px-6 py-2 rounded-full hover:brightness-110 transition-all text-base whitespace-nowrap"
          >
            Programare →
          </Link>
        </div>
      </nav>

      {/* Mobile bar + menu */}
      <div className="md:hidden relative bg-white">
        <div className="flex items-center justify-between h-14 pl-4 pr-2">
          <Link href="/" onClick={() => setOpen(false)} className="relative block w-[68px] h-14 overflow-hidden">
            {/* The logo file has wide empty margins: drawn larger and cropped by the box. */}
            <Image src="/logo.png" alt="Kidokinetiq" width={88} height={88} loading="eager" className="absolute max-w-none left-[-10px] top-[-13px]" />
          </Link>
          <div className="flex items-center gap-1">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center h-11 bg-teal text-navy font-bold text-sm px-5 rounded-full"
            >
              Programare
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Închide meniul' : 'Deschide meniul'}
              className="flex items-center justify-center w-12 h-12 text-navy"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          hidden={!open}
          className="absolute top-full inset-x-0 bg-navy px-3 py-3 shadow-lg max-h-[calc(100dvh-62px)] overflow-y-auto"
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(l.href) ? 'page' : undefined}
              className={`flex items-center min-h-12 px-4 rounded-xl font-semibold text-lg ${isCurrent(l.href) ? 'bg-white/10 text-teal' : 'text-white'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
