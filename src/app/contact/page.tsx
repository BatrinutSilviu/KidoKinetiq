import { Fragment } from 'react'
import PageHero from '@/components/PageHero'
import ContactForm from './ContactForm'

export const metadata = {
  title: 'Contact — Kidokinetiq',
  description: 'Contactează-ne pentru o programare sau mai multe informații.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Hai să vorbim"
        title="Contact"
        subtitle="Suntem bucuroși să răspundem întrebărilor tale și să programăm o evaluare pentru tine."
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-10 sm:py-16 space-y-6 sm:space-y-10">

        {/* Quick info pills */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: '📞', label: 'Telefon', value: '0756 878 820', href: 'tel:+40756878820' },
            { icon: '📧', label: 'Email', value: 'kidokinetiq.contact@gmail.com', href: 'mailto:kidokinetiq.contact@gmail.com' },
            { icon: '📍', label: 'Adresă', value: 'Arad & Timișoara' },
            { icon: '🕐', label: 'Program', value: 'Luni–Sâmbătă' },
          ].map((item) => (
            <div key={item.label} className={`relative bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-200 ${item.href ? 'max-md:col-span-2' : ''}`}>
              <span className="text-2xl sm:text-3xl mb-2 block">{item.icon}</span>
              <p className="text-[10px] sm:text-xs font-semibold text-navy/40 uppercase tracking-widest mb-1">{item.label}</p>
              <p className={`font-semibold text-navy md:text-xs lg:text-sm break-words ${item.href ? 'text-base' : 'text-sm'}`}>
                {/* The link covers the whole card, so a tap anywhere on it works. */}
                {item.href ? <a href={item.href} className="after:absolute after:inset-0">{item.value.split('@').map((part, i) => <Fragment key={part}>{i > 0 && <>@<wbr /></>}{part}</Fragment>)}</a> : item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Form + next steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">

          {/* Form — wider */}
          <div className="md:col-span-3 bg-white rounded-3xl p-5 sm:p-8 md:p-10">
            <h2 className="text-2xl font-bold text-navy mb-1">Trimite un mesaj</h2>
            <p className="text-navy/50 text-sm mb-7">Îți răspundem în maxim 24 de ore.</p>
            <ContactForm />
          </div>

          {/* Right side: what happens next + social */}
          <div className="md:col-span-2 flex flex-col gap-6">

            {/* Next steps */}
            <div className="bg-navy rounded-3xl p-6 sm:p-8 flex-1">
              <h3 className="text-lg font-bold text-white mb-6">Ce urmează?</h3>
              <div className="space-y-5">
                {[
                  { step: '01', icon: '✉️', title: 'Trimiți mesajul', desc: 'Completezi formularul și ne descrii situația.' },
                  { step: '02', icon: '📞', title: 'Te contactăm', desc: 'Îți răspundem în maxim 24 de ore.' },
                  { step: '03', icon: '📋', title: 'Evaluare inițială', desc: 'Stabilim o ședință de evaluare.' },
                  { step: '04', icon: '🌈', title: 'Începem terapia', desc: 'Creăm un plan personalizat pentru tine.' },
                ].map((s) => (
                  <div key={s.step} className="flex gap-4 items-start">
                    <span className="text-xl shrink-0 mt-0.5">{s.icon}</span>
                    <div>
                      <p className="font-semibold text-white text-sm">{s.title}</p>
                      <p className="text-white/50 text-xs leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="bg-teal-soft rounded-3xl p-6">
              <p className="text-xs font-semibold text-navy/50 uppercase tracking-widest mb-4">Urmărește-ne</p>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/kidokinetiq" target="_blank" rel="noopener noreferrer" className="flex-1 bg-white text-navy font-semibold text-sm py-3 rounded-2xl text-center hover:-translate-y-0.5 hover:shadow-md transition-all">
                  Facebook
                </a>
                <a href="https://www.instagram.com/kidokinetiq/" target="_blank" rel="noopener noreferrer" className="flex-1 bg-white text-navy font-semibold text-sm py-3 rounded-2xl text-center hover:-translate-y-0.5 hover:shadow-md transition-all">
                  Instagram
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
