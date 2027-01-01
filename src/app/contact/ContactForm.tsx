'use client'

import { useActionState, type FormEvent } from 'react'
import { sendContactMessage, type ContactState } from './actions'

const initialState: ContactState = { success: false }

type Field = HTMLInputElement | HTMLTextAreaElement

// The browser words its warnings in its own language: on the Romanian page they're replaced with ours. A page the
// visitor had translated (its lang changes) keeps the browser's.
const romanian = (missing: string, wrong = missing) => ({
  onInvalid: (e: FormEvent<Field>) => {
    if (!document.documentElement.lang.startsWith('ro')) return
    e.currentTarget.setCustomValidity(e.currentTarget.validity.valueMissing ? missing : wrong)
  },
  onInput: (e: FormEvent<Field>) => e.currentTarget.setCustomValidity(''),
})

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState)

  if (state.success) {
    return (
      <div className="bg-teal-soft rounded-3xl p-6 sm:p-10 text-center">
        <p className="text-4xl mb-4">✅</p>
        <h3 className="font-bold text-navy text-xl mb-2">Mesaj trimis!</h3>
        <p className="text-navy/60 text-sm">Îți răspundem în maxim 24 de ore.</p>
      </div>
    )
  }

  return (
    <form className="space-y-4" action={formAction}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-navy/60 uppercase tracking-widest mb-1.5">Nume</label>
          <input
            type="text" id="contact-name" name="name" defaultValue={state.values?.name} maxLength={60} autoComplete="family-name" required placeholder="Popescu"
            {...romanian('Completează numele.')}
            className="w-full scroll-mt-32 border-2 border-teal-soft rounded-2xl px-4 py-3 text-base sm:text-sm text-navy font-medium focus:outline-none focus:border-teal placeholder:text-navy/25 transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-surname" className="block text-xs font-semibold text-navy/60 uppercase tracking-widest mb-1.5">Prenume</label>
          <input
            type="text" id="contact-surname" name="surname" defaultValue={state.values?.surname} maxLength={60} autoComplete="given-name" required placeholder="Ion"
            {...romanian('Completează prenumele.')}
            className="w-full scroll-mt-32 border-2 border-teal-soft rounded-2xl px-4 py-3 text-base sm:text-sm text-navy font-medium focus:outline-none focus:border-teal placeholder:text-navy/25 transition-colors"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-xs font-semibold text-navy/60 uppercase tracking-widest mb-1.5">Email <span className="normal-case tracking-normal font-medium">(opțional)</span></label>
        <input
          type="email" id="contact-email" name="email" defaultValue={state.values?.email} maxLength={120} autoComplete="email" placeholder="ion@exemplu.ro"
          {...romanian('Scrie o adresă de email validă, de exemplu ion@exemplu.ro, sau lasă câmpul gol.')}
          className="w-full scroll-mt-32 border-2 border-teal-soft rounded-2xl px-4 py-3 text-base sm:text-sm text-navy font-medium focus:outline-none focus:border-teal placeholder:text-navy/25 transition-colors"
        />
      </div>
      <div>
        <label htmlFor="contact-phone" className="block text-xs font-semibold text-navy/60 uppercase tracking-widest mb-1.5">Telefon</label>
        <input
          type="tel" id="contact-phone" name="phone" defaultValue={state.values?.phone} maxLength={60} autoComplete="tel" required pattern="(\D*\d){6}.*" placeholder="+40 700 000 000"
          {...romanian('Completează numărul de telefon.', 'Scrie un număr de telefon valid, de exemplu 0700 000 000.')}
          className="w-full scroll-mt-32 border-2 border-teal-soft rounded-2xl px-4 py-3 text-base sm:text-sm text-navy font-medium focus:outline-none focus:border-teal placeholder:text-navy/25 transition-colors"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-navy/60 uppercase tracking-widest mb-1.5">Mesaj</label>
        <textarea
          id="contact-message" name="message" defaultValue={state.values?.message} maxLength={5000} rows={4} required
          {...romanian('Scrie mesajul.')}
          placeholder="Descrie situația copilului și ce servicii te interesează..."
          className="w-full scroll-mt-32 border-2 border-teal-soft rounded-2xl px-4 py-3 text-base sm:text-sm text-navy font-medium focus:outline-none focus:border-teal placeholder:text-navy/25 transition-colors resize-none"
        />
      </div>
      {/* Hidden from people; robots that fill in every field give themselves away. */}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error && <p role="alert" className="text-red-500 text-sm">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="w-full bg-navy text-white font-bold py-4 rounded-2xl hover:bg-navy-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? 'Se trimite...' : 'Trimite mesajul →'}
      </button>
    </form>
  )
}
