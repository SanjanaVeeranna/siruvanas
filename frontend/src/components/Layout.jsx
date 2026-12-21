import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Icon, Sparkle } from './ui'
import { SITE, waLink } from '../data/content'
import { btn, btnSmall, container } from '../styles'
import { useAuth } from '../auth/useAuth'
import { useAuthModal } from '../auth/useAuthModal'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Our Work' },
  { to: '/packages', label: 'Packages' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const { user, ready } = useAuth()
  const { openAuth } = useAuthModal()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 20)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-blush/20 bg-linear-to-r from-[#3a1219] via-[#4d1b27] to-[#3a1219] py-1.5 transition-shadow md:py-2.5 duration-300 ${
        scrolled ? 'shadow-[0_10px_30px_-14px_rgba(40,8,16,.6)]' : ''
      }`}
    >
      <div aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-linear-to-r from-blush to-rose" style={{ transform: `scaleX(${progress})` }} />
      <div className={`${container} flex h-12 items-center justify-between md:h-16`}>
        <Link to="/" className="flex items-center gap-2.5 font-serif text-[1.55rem] font-bold text-[#fde9e4] md:gap-3 md:text-[2rem]" aria-label="Siruvanas home">
          <img src="/logo.png" alt="" width="40" height="40" className="size-8 rounded-full ring-2 ring-blush/55 md:size-10" />
          <span>siruvanas</span>
        </Link>
        <nav
          onClick={() => setOpen(false)}
          className={`absolute inset-x-0 top-full flex flex-col items-center gap-4 border-b border-blush/20 bg-[#3a1219] pt-5 pb-6 transition duration-300 md:pointer-events-auto md:static md:translate-y-0 md:flex-row md:gap-9 md:border-0 md:bg-transparent md:p-0 md:opacity-100 ${
            open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
          }`}
        >
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-base font-medium tracking-[.04em] text-[#fbe6e1] after:absolute after:bottom-0 after:left-0 after:h-px after:bg-blush after:transition-all after:duration-300 hover:after:w-full ${
                  isActive ? 'after:w-full' : 'after:w-0'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {ready && user ? (
            <Link to="/account" className={`${btn} ${btnSmall} !border-blush !bg-blush !text-deep hover:!border-white hover:!bg-white max-md:!hidden`}>
              <span className="grid size-5 place-items-center rounded-full bg-deep font-serif text-[.7rem] font-bold text-blush">{(user.name || user.email || '?')[0].toUpperCase()}</span>
              Account
            </Link>
          ) : (
            <button onClick={() => openAuth()} className={`${btn} ${btnSmall} !border-blush !bg-blush !text-deep hover:!border-white hover:!bg-white max-md:!hidden`}>
              Login
            </button>
          )}
        </nav>
        <div className="flex items-center gap-1.5 md:hidden">
          {ready && user ? (
            <Link to="/account" aria-label="Account" className="grid size-8 place-items-center rounded-full bg-blush font-serif text-[1rem] font-bold text-deep active:scale-90">
              {(user.name || user.email || '?')[0].toUpperCase()}
            </Link>
          ) : (
            <button onClick={() => openAuth()} className={`${btn} ${btnSmall} !border-blush !bg-blush !px-3 !py-1 !text-[.62rem] !tracking-[.08em] !text-deep`}>
              Login
            </button>
          )}
                  <button className="cursor-pointer p-2 text-[#fde9e4] md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        </div>
      </div>
    </header>
  )
}

const footLink = 'mb-2 flex items-center gap-2 text-muted transition-colors hover:text-mauve'

function Footer() {
  return (
    <footer className="border-t border-line bg-paper pt-10 md:pt-16">
      <div className={`${container} grid grid-cols-1 gap-7 md:gap-10 md:grid-cols-[1.5fr_1fr_1fr]`}>
        <div>
          <div className="mb-2 flex items-center gap-3 font-serif text-[2rem] font-bold text-mauve">
            <img src="/logo.png" alt="" width="44" height="44" className="rounded-full" />
            <span>siruvanas</span>
          </div>
          <p className="mb-1 font-serif text-[1.4rem] font-semibold italic text-rose">{SITE.tagline}</p>
          <p className="text-sm text-muted">Websites for small businesses, plus digital invitations & event websites — made with love.</p>
        </div>
        <div>
          <h4 className="text-[1.3rem]">Explore</h4>
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={footLink}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h4 className="text-[1.3rem]">Say hello</h4>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className={footLink}>
            <Icon name="instagram" size={16} /> {SITE.handle}
          </a>
          <a href={waLink()} target="_blank" rel="noreferrer" className={footLink}>
            <Icon name="whatsapp" size={16} /> WhatsApp
          </a>
          <a href={`mailto:${SITE.email}`} className={footLink}>
            <Icon name="mail" size={16} /> {SITE.email}
          </a>
        </div>
      </div>
      <div className={`${container} flex items-center justify-center gap-3 pt-7 pb-6 text-xs text-muted md:pt-10 md:pb-8 md:text-sm`}>
        <Sparkle size={10} /> <span>© 2026 Siruvanas. Made with love.</span> <Sparkle size={10} />
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="max-md:[&>:first-child]:flex max-md:[&>:first-child]:min-h-svh max-md:[&>:first-child]:flex-col max-md:[&>:first-child]:justify-center max-md:[&>:first-child]:!pt-[4.2rem] max-md:[&>:first-child]:!pb-8">
        <Outlet />
      </main>
      <Footer />
      <a
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,.45)] transition active:scale-90 before:absolute before:inset-0 before:-z-10 before:animate-ping before:rounded-full before:bg-[#25D366] before:opacity-40 md:right-6 md:bottom-6 md:size-14"
      >
        <Icon name="whatsapp" size={26} />
      </a>
    </>
  )
}
