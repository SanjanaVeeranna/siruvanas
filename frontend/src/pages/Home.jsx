import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CtaBand, Faq, PackageCards } from '../components/Sections'
import CtaLink from '../components/CtaLink'
import DemoCard from '../components/DemoCard'
import { FloatingPetals, Icon, Lotus, Reveal, SectionHeading, Sparkle } from '../components/ui'
import { BUSINESS_SERVICES, BUSINESS_TYPES, DEMOS, FEATURES, OCCASIONS, STEPS, SUPPORT, waLink } from '../data/content'
import { btn, btnOutline, card, carousel, carouselItem, container, eyebrow, section, tint } from '../styles'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(900px_500px_at_85%_20%,rgba(244,201,198,.55),transparent_70%),radial-gradient(700px_400px_at_5%_90%,rgba(169,184,160,.25),transparent_70%)] pt-24 pb-9 md:pt-44 md:pb-20">
      <FloatingPetals />
      <a href="#support" aria-label="Scroll down" className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 animate-bounce text-rose md:hidden">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </a>
      <div className={`${container} relative z-10 grid grid-cols-1 items-center gap-4 md:gap-12 md:grid-cols-[1.1fr_.9fr]`}>
        <div className="text-center md:text-left">
          <motion.span className={`${eyebrow} !text-[.82rem] !tracking-[.16em] md:!text-[.82rem] md:!tracking-[.22em]`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            <Sparkle size={10} /> Websites for small businesses & celebrations
          </motion.span>
          <motion.h1 className="text-[2.75rem] leading-[1.05] md:text-[clamp(2.8rem,6.5vw,5.2rem)] md:leading-[1.12]" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1 }}>
            Beautiful websites for your <em>business & big moments.</em>
          </motion.h1>
          <motion.p className="mx-auto max-w-[540px] text-[1rem] text-ink md:mx-0 md:text-[1.2rem]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25 }}>
            Siruvanas is a creative studio building elegant websites for small businesses, and personalised digital invitations for
            weddings, birthdays, baby showers and every milestone worth celebrating.
          </motion.p>
          <motion.div className="mt-5 flex flex-nowrap justify-center gap-2.5 md:mt-8 md:gap-4 md:justify-start" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4 }}>
            <CtaLink to="/contact" className={`${btn} flex-1 whitespace-nowrap !px-2 !text-[.74rem] md:flex-none md:!px-8 md:!text-[.92rem]`}>
              Get your website
            </CtaLink>
            <Link to="/demo/wedding" className={`${btnOutline} flex-1 whitespace-nowrap !px-2 !text-[.74rem] md:flex-none md:!px-8 md:!text-[.92rem]`}>
              See a live demo
            </Link>
          </motion.div>
          <motion.div className="mt-4 flex flex-wrap justify-center gap-2 md:hidden" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}>
            {[
              ['Weddings', '/demo/wedding'],
              ['Birthdays', '/demo/birthday'],
              ['Baby showers', '/demo/baby'],
              ['Anniversaries', ''],
              ['Business sites', '/contact?package=bizsite'],
            ].map(([t, to]) => {
              const L = to.startsWith('/contact') ? CtaLink : Link
              return (
              <L key={t} to={to} className="rounded-full border border-rose/30 bg-white/60 px-3.5 py-1.5 text-[.8rem] font-medium text-mauve backdrop-blur transition active:scale-95 active:bg-blush">
                {t}
              </L>
              )
            })}
          </motion.div>
        </div>
        <motion.div className="order-first mx-auto w-full max-w-[110px] md:order-none md:max-w-none" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2 }}>
          <div className="relative mx-auto w-full max-w-[520px] animate-float">
            <div aria-hidden="true" className="absolute -inset-[12%] -z-10 animate-pulse rounded-full bg-blush/70 blur-2xl" />
            <div
              aria-hidden="true"
              className="absolute -inset-[7%] animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,var(--color-blush),var(--color-rose),var(--color-sage),var(--color-blush))] opacity-70 [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),#000_calc(100%-1px))]"
            />
            <img src="/logo.png" alt="Siruvanas — floral wreath logo" className="w-full rounded-full shadow-[0_40px_80px_-40px_rgba(139,90,95,.5)]" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Support() {
  return (
    <section id="support" className="scroll-mt-14 bg-ivory2 py-10 md:py-20">
      <div className={`${container} text-center`}>
        <Reveal>
          <h2 className="mb-2 text-[clamp(1.6rem,4vw,3rem)]">
            When you need us, <em>we’re here</em>
          </h2>
          <p className="mx-auto mb-6 max-w-[560px] text-[.95rem] text-muted md:mb-9 md:text-[1.05rem]">
            {SUPPORT.line}{' '}
            <a href={waLink()} target="_blank" rel="noreferrer" className="font-semibold text-rose underline-offset-4 hover:underline">
              Chat with us
            </a>{' '}
            whenever you need help.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto grid max-w-[900px] divide-y divide-line rounded-[18px] bg-paper px-5 py-1 text-left shadow-soft md:grid-cols-2 md:divide-x md:divide-y-0 md:rounded-3xl md:px-6 md:py-3">
            {SUPPORT.items.map((it, i) => (
              <div key={it.label} className="flex items-center gap-3.5 py-3.5 md:justify-center md:gap-5 md:py-4">
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full md:size-[52px] ${
                    i === 0 ? 'bg-blush/60 text-rose' : 'bg-sage/30 text-sage-deep'
                  }`}
                >
                  <Icon name={it.icon} size={22} />
                </span>
                <div>
                  <div className="text-[.78rem] leading-tight text-muted md:text-[.9rem]">{it.label}</div>
                  <div className="font-serif text-[1.2rem] leading-tight font-bold text-deep md:text-[1.55rem]">{it.value}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ['Business Websites', 'Weddings', 'Engagements', 'Birthdays', 'Baby Showers', 'Anniversaries', 'Housewarmings', 'E-cards']
  return (
    <div className="overflow-hidden border-y border-line bg-paper py-2.5 md:py-4" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-6 font-serif text-[1.2rem] md:gap-10 md:text-[1.6rem] font-semibold italic text-mauve">
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} className="inline-flex items-center gap-6 whitespace-nowrap md:gap-10">
            {w} <Sparkle size={10} />
          </span>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section className={section}>
      <div className={`${container} text-center`}>
        <Reveal>
          <Lotus className="mx-auto mb-3 text-rose md:mb-6" />
          <p className="mx-auto max-w-[860px] font-serif text-[clamp(1.3rem,3.2vw,2.4rem)] leading-[1.35] font-semibold text-mauve">
            A little dream, a lot of love. Siruvanas is a creative studio where small businesses and life’s most beautiful moments become
            unforgettable digital experiences — <em className="text-rose">thoughtfully designed, personalised just for you, and easy to share.</em>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Business() {
  return (
    <section id="business" className={`${section} ${tint} scroll-mt-14`}>
      <div className={`${container} grid grid-cols-1 items-center gap-7 md:gap-12 md:grid-cols-2`}>
        <Reveal>
          <span className={eyebrow}>
            <Sparkle size={10} /> For small businesses
          </span>
          <h2>
            A website that makes your business <em>look as good as it is.</em>
          </h2>
          <p className="text-ink">
            No templates that look like everyone else’s. We design a simple, elegant site around your brand, so customers can find you,
            trust you and reach you on WhatsApp in a tap.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5 md:mt-5 md:gap-2">
            {BUSINESS_TYPES.map((t) => (
              <span key={t} className="rounded-full border border-line bg-paper px-3 py-1 text-[.8rem] font-medium text-mauve md:px-4 md:py-1.5 md:text-[.92rem]">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6 flex gap-2.5 md:mt-8 md:gap-4">
            <CtaLink to="/contact?package=bizsite" className={`${btn} flex-1 !px-2 !text-[.72rem] md:flex-none md:!px-8 md:!text-[.92rem]`}>
              Start my website
            </CtaLink>
            <Link to="/packages" className={`${btnOutline} flex-1 !px-2 !text-[.72rem] md:flex-none md:!px-8 md:!text-[.92rem]`}>
              See packages
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {BUSINESS_SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className={`${card} !p-4 md:!p-6`}>
                <h3 className="mb-1 text-[1.05rem] md:text-[1.25rem]">{s.title}</h3>
                <p className="mb-0 text-[.82rem] leading-snug text-muted md:text-[.95rem]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Occasions() {
  return (
    <section className={section}>
      <div className={container}>
        <SectionHeading eyebrow="Celebrations" title="For every celebration" text="From grand weddings to little first birthdays — each invitation is designed around your story." />
        <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
          {OCCASIONS.map((o, i) => (
            <Reveal key={o.key} delay={(i % 3) * 0.1}>
              <div className={`${card} !p-4 transition duration-400 hover:-translate-y-1.5 hover:border-rose md:!p-8`}>
                <span className="font-serif text-[.95rem] text-rose italic md:text-[1.1rem]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mb-1 text-[1.15rem] md:text-[1.6rem]">{o.title}</h3>
                <p className="mb-0 text-[.82rem] leading-snug text-muted md:text-base">{o.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className={section}>
      <div className={container}>
        <SectionHeading eyebrow="Digital invitations" title="Everything your guests need" text="One beautiful link — no printing, no postage, no lost cards." />
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 md:gap-6">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.1}>
              <div className="p-1 text-center md:p-4">
                <span className="mb-2.5 inline-grid size-11 place-items-center md:mb-4 md:size-16 rounded-full bg-linear-to-br from-blush to-[#fbe3df] text-deep shadow-[0_6px_16px_-8px_var(--color-rose)]">
                  <Icon name={f.icon} />
                </span>
                <h3 className="mb-1 text-[1.05rem] md:text-[1.45rem]">{f.title}</h3>
                <p className="mb-0 text-[.82rem] leading-snug text-muted md:text-base">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function DemoPreview() {
  return (
    <section className={`${section} ${tint}`}>
      <div className={container}>
        <SectionHeading eyebrow="Try one" title="Click, explore, imagine" text="These are live sample invitations. Open one and picture it with your names on it." />
        <div className={carousel}>
          {Object.entries(DEMOS).map(([key, d], i) => (
            <Reveal key={key} delay={i * 0.1} className={carouselItem}>
              <DemoCard id={key} d={d} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className={section}>
      <div className={container}>
        <SectionHeading eyebrow="How to order" title="Simple, from hello to share" />
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <li className="border-t border-rose pt-3 md:pt-5">
                <span className="mb-1.5 block font-serif text-[1.7rem] leading-none md:mb-2.5 md:text-[2.2rem] text-rose italic">{s.n}</span>
                <h3 className="mb-1 text-[1.2rem] md:text-[1.4rem]">{s.title}</h3>
                <p className="mb-0 text-[.92rem] text-muted md:text-base">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function PackagesPreview() {
  return (
    <section className={`${section} ${tint}`}>
      <div className={container}>
        <SectionHeading eyebrow="Packages" title="Start simple, grow as you need" text="Clear options for your business or your celebration. Add custom features anytime." />
        <PackageCards />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Support />
      <Marquee />
      <About />
      <Business />
      <Occasions />
      <Features />
      <DemoPreview />
      <Process />
      <PackagesPreview />
      <Faq />
      <CtaBand />
    </>
  )
}
