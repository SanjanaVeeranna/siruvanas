import { Link } from 'react-router-dom'
import { Reveal } from './ui'
import { card } from '../styles'

// Shared frame for login / signup / reset pages.
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <section className="flex min-h-svh items-center justify-center px-4 pt-24 pb-12 md:pt-32">
      <Reveal className="w-full max-w-[440px]">
        <div className="mb-5 text-center">
          <Link to="/" aria-label="Siruvanas home">
            <img src="/logo.png" alt="" width="64" height="64" className="mx-auto size-14 rounded-full shadow-soft md:size-16" />
          </Link>
          <h1 className="mt-3 mb-1 !text-[1.9rem] md:!text-[2.3rem]">{title}</h1>
          {subtitle && <p className="mb-0 text-[.95rem] text-muted">{subtitle}</p>}
        </div>
        <div className={`${card} !h-auto !p-5 md:!p-7`}>{children}</div>
        {footer && <p className="mt-5 text-center text-[.95rem] text-muted">{footer}</p>}
      </Reveal>
    </section>
  )
}

export function Alert({ kind = 'error', children }) {
  const tone = kind === 'error' ? 'border-[#e3b3b8] bg-[#fdeeee] text-[#8e2f3a]' : 'border-sage bg-sage/20 text-[#3f5a3a]'
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-[.92rem] ${tone}`}>
      {children}
    </div>
  )
}
