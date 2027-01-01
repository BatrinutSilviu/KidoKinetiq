'use server'

import { randomUUID } from 'node:crypto'
import { Resend } from 'resend'

export type ContactFields = { name: string; surname: string; email: string; phone: string; message: string }
// `values`: what was typed, given back when it wasn't sent, so the form can keep it.
export type ContactState = { success: boolean; error?: string; values?: ContactFields }

// As long as the admin keeps of each.
const MAX: Record<keyof ContactFields, number> = { name: 60, surname: 60, email: 120, phone: 60, message: 5000 }

function read(formData: FormData): ContactFields {
  const field = (key: keyof ContactFields) => String(formData.get(key) ?? '').trim().slice(0, MAX[key])
  return { name: field('name'), surname: field('surname'), email: field('email'), phone: field('phone'), message: field('message') }
}

// The message appears in the admin (admin.kidokinetiq.ro → Mesaje). In the form, "name" is the surname (Nume).
async function sendToAdmin(f: ContactFields) {
  const url = process.env.ADMIN_MESSAGES_URL
  const token = process.env.ADMIN_MESSAGES_TOKEN
  if (!url || !token) throw new Error('ADMIN_MESSAGES_URL or ADMIN_MESSAGES_TOKEN is not set')
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ id: randomUUID(), first_name: f.surname, last_name: f.name, email: f.email, phone: f.phone, message: f.message }),
    signal: AbortSignal.timeout(5000),
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`the admin answered ${res.status}`)
}

async function sendEmail(f: ContactFields) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  // A refused email comes back as `error`; it isn't thrown.
  const { error } = await resend.emails.send({
    from: 'Kidokinetiq Contact <onboarding@resend.dev>',
    to: 'kidokinetiq.contact@gmail.com',
    replyTo: f.email || undefined,
    subject: `Mesaj nou de la ${f.name} ${f.surname}`.replace(/\s+/g, ' '),
    text: `Nume: ${f.name} ${f.surname}\nTelefon: ${f.phone}\nEmail: ${f.email || 'N/A'}\n\nMesaj:\n${f.message}`,
  })
  if (error) throw new Error(`${error.name} (${error.statusCode})`)
}

export async function sendContactMessage(_prevState: ContactState, formData: FormData): Promise<ContactState> {
  // A field people don't see: only robots fill it in. They're told it worked.
  if (formData.get('website')) return { success: true }

  const values = read(formData)
  if (!values.name || !values.surname || !values.message || !/(\D*\d){6}/.test(values.phone)) {
    return { success: false, error: 'Completează numele, prenumele, un număr de telefon valid și mesajul.', values }
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return { success: false, error: 'Adresa de email nu este validă. Corecteaz-o sau lasă câmpul gol.', values }
  }

  // Both at once: the message got through if either did. The log never holds what was written.
  const results = await Promise.allSettled([sendToAdmin(values), sendEmail(values)])
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`Contact message not sent to the ${i ? 'email' : 'admin'}:`, r.reason instanceof Error ? r.reason.message : 'unknown error')
  })
  if (results.some((r) => r.status === 'fulfilled')) return { success: true }
  return { success: false, error: 'A apărut o eroare și mesajul nu a fost trimis. Încearcă din nou sau sună-ne.', values }
}
