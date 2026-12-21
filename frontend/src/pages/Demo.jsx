import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import CtaLink from '../components/CtaLink'
import { FloatingPetals, Icon, Lotus, Reveal, Sparkle, useCountdown } from '../components/ui'
import { sendRsvp } from '../api'
import { DEMOS } from '../data/content'
import { card, field, label } from '../styles'

const wrap = 'mx-auto max-w-[1000px] px-5 py-10 md:px-6 md:py-24'
const h2 = 'mb-5 text-center md:mb-8'
const intro = 'mx-auto mb-5 max-w-[680px] font-serif text-[clamp(1.2rem,3vw,2rem)] md:mb-8 leading-[1.4] text-(--acc-deep)'
const demoBtn =
  'inline-flex cursor-pointer items-center justify-center rounded-full border border-(--acc-deep) bg-(--acc-deep) px-8 py-3.5 text-[.92rem] font-medium uppercase tracking-[.06em] text-paper transition duration-300 hover:-translate-y-0.5 hover:bg-deep disabled:opacity-60'

function Countdown({ target }) {
  const t = useCountdown(target)
  return (
    <div className="flex justify-center gap-[clamp(.8rem,3vw,2rem)]">
      {Object.entries(t).map(([k, v]) => (
        <div key={k} className="min-w-[62px] rounded-2xl border border-(--t1) bg-white/65 px-1.5 py-3 md:min-w-[76px] md:px-2.5 md:py-4">
          <strong className="block font-serif text-[clamp(2rem,6vw,3rem)] leading-none font-medium text-(--acc-deep)">{String(v).padStart(2, '0')}</strong>
          <span className="text-[.72rem] uppercase tracking-[.18em] text-muted">{k}</span>
        </div>
      ))}
    </div>
  )
}

export default function Demo() {
  const { type } = useParams()
  const d = DEMOS[type]
  const [rsvp, setRsvp] = useState({ name: '', attending: 'yes', guests: 1 })
  const [done, setDone] = useState(false)
  const [sending, setSending] = useState(false)
  const [err, setErr] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setSending(true)
    setErr(false)
    try {
      await sendRsvp({ demo: type, name: rsvp.name, attending: rsvp.attending, guests: Number(rsvp.guests) })
      setDone(true)
    } catch {
      setErr(true)
    } finally {
      setSending(false)
    }
  }

  if (!d) return <Navigate to="/portfolio" replace />

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.events[0].venue + ' ' + d.place)}`

  return (
    <div className={`theme-${d.theme} min-h-screen bg-(--t2) text-ink [&_h1]:text-(--acc-deep) [&_h2]:text-(--acc-deep) [&_h3]:text-(--acc-deep)`}>
      <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-deep px-5 py-3 text-[.8rem] tracking-[.05em] text-paper">
        <Link to="/portfolio" className="underline underline-offset-4">← Back to Siruvanas</Link>
        <span className="hidden opacity-75 sm:inline">Sample invitation · made by Siruvanas</span>
        <CtaLink to="/contact" className="underline underline-offset-4">Create yours</CtaLink>
      </div>

      <section className="relative flex min-h-[calc(100svh-2.75rem)] flex-col justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_0%,var(--t1),transparent_70%)] px-6 py-10 text-center md:block md:min-h-0 md:py-32">
        <FloatingPetals count={12} />
        <Reveal className="relative z-10">
          <p className="font-serif text-[1.7rem] font-semibold italic text-(--acc)">{d.kicker}</p>
          <h1 className="!my-[.2em] !text-[clamp(2.4rem,9vw,6.5rem)]">{d.names}</h1>
          <Lotus className="mx-auto my-2 text-(--acc)" />
          <p className="mt-4 mb-0 text-[1.3rem] uppercase tracking-[.12em]">{d.dateText}</p>
          <p className="text-muted">{d.place}</p>
        </Reveal>
      </section>

      <section className={`${wrap} text-center`}>
        <Reveal>
          <p className={intro}>{d.intro}</p>
          <Countdown target={d.date} />
        </Reveal>
      </section>

      <section className="bg-(--t1)">
        <div className={wrap}>
          <Reveal>
            <h2 className={h2}>{d.storyTitle}</h2>
          </Reveal>
          <div className="grid gap-6 md:gap-8 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
            {d.story.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="px-2 text-center">
                  <span className="inline-block font-serif text-[1.5rem] text-(--acc) italic">{s.when}</span>
                  <h3>{s.title}</h3>
                  <p className="mb-0">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} text-center`}>
        <Reveal>
          <h2 className={h2}>Celebrations</h2>
        </Reveal>
        <div className="grid gap-3 md:gap-5 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
          {d.events.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.08}>
              <div className="flex flex-col items-center rounded-[22px] border border-(--t1) bg-white/70 px-5 py-7 text-(--acc)">
                <Sparkle size={12} />
                <h3>{e.name}</h3>
                <p className="mb-1 text-ink">{e.time}</p>
                <p className="mb-3 text-[.92rem] text-muted">{e.venue}</p>
                <a href={mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border-b border-current text-[.85rem] uppercase tracking-[.08em] text-(--acc-deep)">
                  <Icon name="map" size={16} /> View on map
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-(--t1)">
        <div className={wrap}>
          <Reveal>
            <h2 className={h2}>Moments</h2>
            <div className="mx-auto grid max-w-[720px] grid-cols-3 gap-2 md:gap-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className={`grid place-items-center rounded-2xl border border-dashed border-(--acc) bg-linear-to-br from-white/80 to-(--t2) text-(--acc) ${
                    n === 2 || n === 5 ? 'aspect-[.8]' : 'aspect-square'
                  }`}
                >
                  <Icon name="image" size={28} />
                </div>
              ))}
            </div>
            <p className="mt-4 mb-0 text-center text-[.9rem] text-muted">Your photos appear here.</p>
          </Reveal>
        </div>
      </section>

      <section className={`${wrap} text-center`}>
        <Reveal>
          <h2 className={h2}>RSVP</h2>
          <p className={intro}>{d.rsvpCta}</p>
          {done ? (
            <div className={`${card} mx-auto max-w-[520px] px-8 py-12`}>
              <h3>Thank you, {rsvp.name || 'dear guest'} ♡</h3>
              <p className="mb-0">Your reply was recorded. This is a sample invitation — on yours, every reply reaches you instantly.</p>
            </div>
          ) : (
            <form className={`${card} mx-auto grid max-w-[520px] gap-3.5 text-left md:gap-5`} onSubmit={submit}>
              <label className={label}>
                Your name
                <input className={field} required value={rsvp.name} onChange={(e) => setRsvp({ ...rsvp, name: e.target.value })} />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  Attending?
                  <select className={field} value={rsvp.attending} onChange={(e) => setRsvp({ ...rsvp, attending: e.target.value })}>
                    <option value="yes">Joyfully yes</option>
                    <option value="no">Regretfully no</option>
                  </select>
                </label>
                <label className={label}>
                  Guests
                  <input className={field} type="number" min="1" max="10" value={rsvp.guests} onChange={(e) => setRsvp({ ...rsvp, guests: e.target.value })} />
                </label>
              </div>
              <button className={demoBtn} disabled={sending}>
                {sending ? 'Sending…' : 'Send RSVP'}
              </button>
              {err && <p className="mb-0 text-[.92rem] text-[#a4474f]">Sorry, that didn’t go through. Please try again.</p>}
            </form>
          )}
        </Reveal>
      </section>

      <footer className="border-t border-line bg-paper px-4 py-7 text-center font-serif text-[1.1rem] md:py-10 md:text-[1.3rem] text-mauve">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <img src="/logo.png" alt="" width="36" height="36" className="rounded-full" /> Invitation by Siruvanas
        </Link>
      </footer>
    </div>
  )
}
