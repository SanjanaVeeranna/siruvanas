import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Icon, Reveal, SectionHeading } from '../components/ui'
import { sendEnquiry } from '../api'
import { PACKAGES, SITE, waLink } from '../data/content'
import { btn, card, container, field, label, pageHead } from '../styles'

const OCCASION_OPTIONS = ['Website for my business', 'Wedding', 'Engagement', 'Birthday', 'Baby shower / Naming ceremony', 'Anniversary', 'Housewarming', 'Something else']
const contactLink = 'flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3 text-[.95rem] text-mauve md:px-5 md:py-4 md:text-base transition duration-300 hover:translate-x-1.5 hover:border-rose'

export default function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState({
    name: '',
    contact: '',
    occasion: OCCASION_OPTIONS[0],
    package: params.get('package') || 'bizsite',
    event_date: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await sendEnquiry(form)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const waText = `Hi Siruvanas! I'm ${form.name || '…'}. I'd like help with: ${form.occasion.toLowerCase()} (${
    PACKAGES.find((p) => p.key === form.package)?.name
  }).${form.event_date ? ` Date: ${form.event_date}.` : ''}`

  return (
    <>
      <section className={`${pageHead} pb-11 md:pb-28`}>
        <div className={container}>
          <SectionHeading eyebrow="Contact" title="Let’s make yours beautiful" text="Tell us a little about your business or celebration. We’ll reply with ideas and a clear plan." />
        </div>
        <div className={`${container} grid grid-cols-1 items-start gap-6 md:gap-10 md:grid-cols-[1.4fr_1fr]`}>
          <Reveal>
            {status === 'sent' ? (
              <div className={`${card} px-8 py-12 text-center`}>
                <h3>Thank you ♡</h3>
                <p className="mb-0">Your enquiry has reached us. We’ll get back to you very soon.</p>
              </div>
            ) : (
              <form className={`${card} grid gap-3.5 md:gap-5`} onSubmit={submit}>
                <label className={label}>
                  Your name
                  <input className={field} required value={form.name} onChange={set('name')} placeholder="Ananya" />
                </label>
                <label className={label}>
                  WhatsApp number or email
                  <input className={field} required value={form.contact} onChange={set('contact')} placeholder="+91 …" />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className={label}>
                    What do you need?
                    <select className={field} value={form.occasion} onChange={set('occasion')}>
                      {OCCASION_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </label>
                  <label className={label}>
                    Package
                    <select className={field} value={form.package} onChange={set('package')}>
                      {PACKAGES.map((p) => (
                        <option key={p.key} value={p.key}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className={label}>
                  Event / launch date (if any)
                  <input className={field} type="date" value={form.event_date} onChange={set('event_date')} />
                </label>
                <label className={label}>
                  Tell us about it
                  <textarea className={field} rows="4" value={form.message} onChange={set('message')} placeholder="Your business or event, colours you love, anything special…" />
                </label>
                <button className={btn} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                </button>
                {status === 'error' && (
                  <p className="mb-0 text-[.92rem] text-[#a4474f]">
                    We couldn’t send that just now. Please message us directly on{' '}
                    <a className="underline" href={waLink(waText)} target="_blank" rel="noreferrer">
                      WhatsApp
                    </a>{' '}
                    instead.
                  </p>
                )}
              </form>
            )}
          </Reveal>

          <Reveal delay={0.15}>
            <aside className="grid gap-2.5 py-1 md:gap-3.5 md:py-2">
              <h3>Prefer to chat?</h3>
              <p className="mb-0 text-muted">The quickest way to reach us is a message.</p>
              <a className={contactLink} href={waLink(waText)} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" /> WhatsApp us
              </a>
              <a className={contactLink} href={SITE.instagram} target="_blank" rel="noreferrer">
                <Icon name="instagram" /> {SITE.handle}
              </a>
              <a className={contactLink} href={`mailto:${SITE.email}`}>
                <Icon name="mail" /> {SITE.email}
              </a>
              <p className="mb-0 text-sm text-muted">Good to have ready: your logo or event details, a few photos, and the colours you love.</p>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
