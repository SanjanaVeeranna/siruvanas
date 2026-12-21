import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Reveal } from '../components/ui'
import { useAuth } from '../auth/useAuth'
import { btn, btnOutline, card } from '../styles'

export default function Account() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const initial = (user.name || user.email || '?').trim()[0].toUpperCase()

  const signOut = async () => {
    setBusy(true)
    await logout()
    navigate('/', { replace: true })
  }

  return (
    <section className="flex min-h-svh items-center px-4 pt-24 pb-12 md:pt-36">
      <div className="mx-auto w-full max-w-[560px]">
        <Reveal>
          <div className={`${card} !h-auto text-center`}>
            <span className="mx-auto mb-3 grid size-20 place-items-center rounded-full bg-linear-to-br from-blush to-rose font-serif text-[2.4rem] font-bold text-paper shadow-soft">{initial}</span>
            <h1 className="!mb-0 !text-[1.9rem] md:!text-[2.4rem]">Hello, {user.name || 'there'}</h1>
            <p className="mb-5 break-all text-muted">{user.email}</p>

            <div className="mb-5 rounded-2xl border border-line bg-ivory p-4 text-left">
              <h3 className="mb-1 !text-[1.2rem]">Your enquiries</h3>
              <p className="mb-3 text-[.92rem] text-muted">Soon you’ll be able to follow your website or invitation here, from first draft to delivery.</p>
              <Link to="/contact" className="text-[.92rem] font-semibold text-rose underline-offset-4 hover:underline">
                Start a new enquiry →
              </Link>
            </div>

            <div className="flex gap-2.5">
              <Link to="/packages" className={`${btn} flex-1 !px-2`}>
                See packages
              </Link>
              <button onClick={signOut} disabled={busy} className={`${btnOutline} flex-1 !px-2`}>
                {busy ? 'Logging out…' : 'Log out'}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
