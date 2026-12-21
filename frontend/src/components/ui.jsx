import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { eyebrow as eyebrowCls } from '../styles'

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Sparkle({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="text-rose">
      <path d="M12 0c.8 6.5 5.5 11.2 12 12-6.5.8-11.2 5.5-12 12-.8-6.5-5.5-11.2-12-12C6.5 11.2 11.2 6.5 12 0z" fill="currentColor" />
    </svg>
  )
}

export function Lotus({ className = '' }) {
  return (
    <svg className={className} width="64" height="34" viewBox="0 0 64 34" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
      <path d="M32 31C26 24 26 12 32 3c6 9 6 21 0 28z" />
      <path d="M31 31C22 29 15 22 14 11c9 1 16 9 17 20z" />
      <path d="M33 31c9-2 16-9 17-20-9 1-16 9-17 20z" />
      <path d="M2 24c10 0 20 3 29 7M62 24c-10 0-20 3-29 7" />
    </svg>
  )
}

export function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <Reveal className={`mb-7 md:mb-12 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className={eyebrowCls}>
          <Sparkle size={10} /> {eyebrow} <Sparkle size={10} />
        </span>
      )}
      <h2
        className={`after:mt-2.5 after:block after:h-0.5 after:w-[120px] after:rounded after:bg-linear-to-r after:from-transparent after:via-rose after:to-transparent ${
          center ? 'after:mx-auto' : ''
        }`}
      >
        {title}
      </h2>
      {text && <p className={`mt-2.5 max-w-[580px] text-[.98rem] text-ink md:mt-3 md:text-[1.1rem] ${center ? 'mx-auto' : ''}`}>{text}</p>}
    </Reveal>
  )
}

const ICONS = {
  heart: 'M12 21s-7-4.6-9.3-9.1C1.1 8.7 2.9 5 6.3 5c2 0 3.5 1.1 4.2 2.4h3C14.2 6.1 15.7 5 17.7 5c3.4 0 5.2 3.7 3.6 6.9C19 16.4 12 21 12 21z',
  map: 'M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12zm0-9a3 3 0 110-6 3 3 0 010 6z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  clock: 'M12 7v5l3 2M12 21a9 9 0 100-18 9 9 0 000 18z',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5a1 1 0 100-.01',
  share: 'M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zm12 7a3 3 0 100-6 3 3 0 000 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  whatsapp: 'M3 21l1.6-4.8A9 9 0 1112 21a9 9 0 01-4.4-1.1L3 21zm6-12c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 9z',
  instagram: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM17.3 6.8h.01',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zm10 3a3 3 0 100-6 3 3 0 000 6z',
  eyeoff: 'M3 3l18 18M10.6 6.1A9.8 9.8 0 0112 6c6.5 0 10 6 10 6a17 17 0 01-3.2 3.9M6.6 6.7A16.6 16.6 0 002 12s3.5 7 10 7c1.7 0 3.2-.4 4.5-1M9.9 9.9a3 3 0 004.2 4.2',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  checkcircle: 'M12 21a9 9 0 100-18 9 9 0 000 18zM8 12.5l3 3 5-6',
}

export function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

export function useCountdown(target) {
  const calc = () => {
    const diff = Math.max(0, new Date(target).getTime() - Date.now())
    return {
      days: Math.floor(diff / 864e5),
      hours: Math.floor((diff / 36e5) % 24),
      minutes: Math.floor((diff / 6e4) % 60),
      seconds: Math.floor((diff / 1e3) % 60),
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])
  return t
}

export function FloatingPetals({ count = 9 }) {
  const petals = Array.from({ length: count }, (_, i) => ({
    left: (i * 37 + 8) % 100,
    delay: (i * 1.7) % 9,
    dur: 12 + ((i * 3) % 8),
    size: 10 + ((i * 5) % 14),
  }))
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="absolute -top-10 animate-fall rounded-[80%_0_80%_0] bg-linear-to-br from-blush to-[#f7d9d6] opacity-70"
          style={{ left: `${p.left}%`, animationDelay: `-${p.delay}s`, animationDuration: `${p.dur}s`, width: p.size, height: p.size * 1.3 }} />
      ))}
    </div>
  )
}
