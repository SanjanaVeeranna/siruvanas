import { useState } from 'react'
import CtaLink from './CtaLink'
import { Icon, Reveal, SectionHeading } from './ui'
import { FAQS, PACKAGES, PACKAGE_NOTES } from '../data/content'
import { btn, btnLight, btnOutline, card, carousel, carouselItem, container, narrow, section } from '../styles'

export function PackageCards({ showNotes = false }) {
  const [group, setGroup] = useState('business')
  const tab = (key) =>
    `cursor-pointer rounded-full px-4 py-2 text-[.9rem] font-medium md:px-6 md:py-2.5 md:text-base transition duration-300 ${group === key ? 'bg-mauve text-paper' : 'text-mauve hover:bg-blush/40'}`
  return (
    <>
      <div className="mx-auto mb-6 flex w-max md:mb-9 max-w-full gap-1.5 rounded-full border border-line bg-paper p-1.5" role="tablist">
        <button role="tab" aria-selected={group === 'business'} className={tab('business')} onClick={() => setGroup('business')}>
          For businesses
        </button>
        <button role="tab" aria-selected={group === 'celebration'} className={tab('celebration')} onClick={() => setGroup('celebration')}>
          For celebrations
        </button>
      </div>
      <div className={carousel} key={group}>
        {PACKAGES.filter((p) => p.group === group).map((p, i) => (
          <Reveal key={p.key} delay={i * 0.1} className={carouselItem}>
            <article
              className={`${card} flex flex-col gap-1.5 ${
                p.featured ? 'md:-translate-y-2.5 border-rose bg-linear-to-b from-[#fff5f0] to-blush shadow-[0_24px_50px_-22px_rgba(176,86,106,.55)]' : ''
              }`}
            >
              <span className="mb-4 inline-block self-start rounded-full bg-blush px-3.5 py-0.5 text-xs uppercase tracking-[.12em] text-deep">{p.tag}</span>
              <h3 className="mb-1">{p.name}</h3>
              <p className="text-muted">{p.desc}</p>
              <ul className="mt-3 mb-5 grid flex-1 gap-2 md:mt-4 md:mb-6 md:gap-2.5">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[.95rem]">
                    <span className="mt-1 shrink-0 text-sage-deep">
                      <Icon name="check" size={16} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mb-3 font-serif text-[1.4rem] italic text-mauve">Price on request</div>
              <CtaLink to={`/contact?package=${p.key}`} className={p.featured ? btn : btnOutline}>
                Choose this
              </CtaLink>
            </article>
          </Reveal>
        ))}
      </div>
      {showNotes && (
        <Reveal>
          <ul className="mx-auto mt-10 grid max-w-[680px] gap-2 text-center text-muted">
            {PACKAGE_NOTES.map((n) => (
              <li key={n}>♡ {n}</li>
            ))}
          </ul>
        </Reveal>
      )}
    </>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className={section}>
      <div className={narrow}>
        <SectionHeading eyebrow="FAQs" title="Little questions, lovely answers" />
        <div className="grid gap-2.5 md:gap-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q}>
                <div className="overflow-hidden rounded-2xl border border-line bg-paper">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left font-serif text-[1.15rem] font-bold leading-tight text-mauve md:px-6 md:py-5 md:text-[1.45rem]"
                  >
                    <span>{f.q}</span>
                    <span
                      aria-hidden="true"
                      className={`relative block h-4 w-4 shrink-0 before:absolute before:inset-x-0 before:top-[7px] before:h-0.5 before:bg-rose after:absolute after:inset-y-0 after:left-[7px] after:w-0.5 after:bg-rose after:transition-transform after:duration-300 ${
                        isOpen ? 'after:scale-y-0' : ''
                      }`}
                    />
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-400 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="mb-0 px-4 pb-4 text-[.95rem] text-muted md:px-6 md:pb-5 md:text-base">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <section className={section}>
      <div className={container}>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-mauve to-rose px-5 py-9 text-center text-paper md:rounded-[32px] md:py-20">
            <h2 className="text-paper">Ready to get started?</h2>
            <p className="mx-auto mb-5 max-w-[480px] text-[.95rem] opacity-90 md:mb-7 md:text-base">Tell us about your business or your celebration and we’ll turn it into something beautiful.</p>
            <CtaLink to="/contact" className={btnLight}>
              Get in touch
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
