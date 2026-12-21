import { useCallback, useMemo, useState } from 'react'
import AuthModal from '../components/AuthModal'
import { AuthModalContext } from './modalContext'
import { setPendingNext } from './pendingNext'

export default function AuthModalProvider({ children }) {
  const [state, setState] = useState({ open: false, mode: 'login', message: '', next: null })

  const openAuth = useCallback(({ message = '', next = null, mode = 'login' } = {}) => {
    setPendingNext(next) // so the destination survives an email-confirmation round trip
    setState({ open: true, mode, message, next })
  }, [])
  const closeAuth = useCallback(() => setState((s) => ({ ...s, open: false })), [])
  const setMode = useCallback((mode) => setState((s) => ({ ...s, mode })), [])

  const value = useMemo(() => ({ openAuth, closeAuth }), [openAuth, closeAuth])
  return (
    <AuthModalContext.Provider value={value}>
      {children}
      <AuthModal state={state} onClose={closeAuth} setMode={setMode} />
    </AuthModalContext.Provider>
  )
}
