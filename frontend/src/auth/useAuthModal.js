import { useContext } from 'react'
import { AuthModalContext } from './modalContext'

// openAuth({ message, next, mode }) shows the login popup. mode: 'login' (default) or 'signup'.
export function useAuthModal() {
  const ctx = useContext(AuthModalContext)
  if (!ctx) throw new Error('useAuthModal must be used inside <AuthModalProvider>')
  return ctx
}
