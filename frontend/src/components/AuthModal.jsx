import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Icon } from './ui'
import { Alert } from './AuthShell'
import CheckEmail from './CheckEmail'
import LoginForm from './forms/LoginForm'
import SignupForm from './forms/SignupForm'
import { clearPendingNext } from '../auth/pendingNext'
import { btnOutline } from '../styles'

// The login / signup popup. Opens over whatever page you're on.
export default function AuthModal({ state, onClose: closeModal, setMode }) {
  const { open, mode, message, next } = state
  const navigate = useNavigate()
  const [sentTo, setSentTo] = useState('')
  const onClose = useCallback(() => {
    setSentTo('')
    closeModal()
  }, [closeModal])

  // close on Escape + stop the page behind from scrolling while open
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const done = () => {
    clearPendingNext()
    onClose()
    if (next) navigate(next)
  }
  const switchTo = (m) => {
    setSentTo('')
    setMode(m)
  }

  const isLogin = mode === 'login'
  const title = sentTo ? 'Check your email' : isLogin ? 'Welcome back' : 'Create your account'
  const subtitle = sentTo ? 'One last step' : isLogin ? 'Log in to your Siruvanas account' : 'Free, and takes less than a minute'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-deep/60 backdrop-blur-sm md:items-center md:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            className="relative max-h-[94svh] w-full max-w-[440px] overflow-y-auto rounded-t-3xl border border-line bg-paper px-5 pt-6 pb-7 shadow-[0_30px_80px_-20px_rgba(40,8,16,.55)] md:rounded-3xl md:px-8 md:pt-8"
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          >
            <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 cursor-pointer rounded-full p-2 text-muted transition hover:bg-blush/40 hover:text-deep">
              <Icon name="close" size={20} />
            </button>

            <div className="mb-4 text-center">
              <img src="/logo.png" alt="" width="56" height="56" className="mx-auto size-12 rounded-full shadow-soft md:size-14" />
              <h2 id="auth-title" className="mt-2 mb-0.5 !text-[1.7rem] md:!text-[2rem]">{title}</h2>
              <p className="mb-0 text-[.92rem] text-muted">{subtitle}</p>
            </div>

            {message && !sentTo && (
              <div className="mb-4">
                <Alert kind="success">{message}</Alert>
              </div>
            )}

            {sentTo ? (
              <CheckEmail
                email={sentTo}
                action={
                  <button onClick={() => switchTo('login')} className={btnOutline}>
                    Go to login
                  </button>
                }
              />
            ) : isLogin ? (
              <>
                <LoginForm autoFocus onSuccess={done} onNavigate={onClose} />
                <div className="my-5 flex items-center gap-3 text-xs tracking-[.14em] text-muted uppercase">
                  <span className="h-px flex-1 bg-line" /> New to Siruvanas? <span className="h-px flex-1 bg-line" />
                </div>
                <button type="button" onClick={() => switchTo('signup')} className={`${btnOutline} w-full`}>
                  Sign up for free
                </button>
              </>
            ) : (
              <>
                <SignupForm autoFocus onLoggedIn={done} onSent={setSentTo} onGoLogin={() => switchTo('login')} />
                <p className="mt-5 mb-0 text-center text-[.95rem] text-muted">
                  Already have an account?{' '}
                  <button type="button" onClick={() => switchTo('login')} className="cursor-pointer font-semibold text-rose underline-offset-4 hover:underline">
                    Log in
                  </button>
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
