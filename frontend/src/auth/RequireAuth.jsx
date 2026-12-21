import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './useAuth'

export default function RequireAuth({ children }) {
  const { user, ready } = useAuth()
  const { pathname } = useLocation()
  if (!ready) return <div className="grid min-h-svh place-items-center text-muted">Loading…</div>
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(pathname)}`} replace />
  return children
}
