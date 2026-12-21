import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import AuthShell, { Alert } from '../components/AuthShell'
import LoginForm from '../components/forms/LoginForm'
import { useAuth } from '../auth/useAuth'
import { clearPendingNext, peekPendingNext } from '../auth/pendingNext'

// Only allow redirects to pages on this site
const safeNext = (n) => (n && n.startsWith('/') && !n.startsWith('//') ? n : '/account')

export default function Login() {
  const { user, ready } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = safeNext(params.get('next') || peekPendingNext())

  // After clicking the email-confirmation link, Supabase adds tokens to the address bar. We don't need them.
  useEffect(() => {
    if (window.location.hash.includes('access_token') || window.location.hash.includes('error')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [])

  useEffect(() => {
    if (ready && user) clearPendingNext()
  }, [ready, user])

  if (ready && user) return <Navigate to={next} replace />

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your Siruvanas account"
      footer={
        <>
          New here?{' '}
          <Link to="/signup" className="font-semibold text-rose underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm onSuccess={() => {
          clearPendingNext()
          navigate(next, { replace: true })
        }}>
        {params.get('confirmed') && <Alert kind="success">Email confirmed! Log in to continue.</Alert>}
        {params.get('reset') && <Alert kind="success">Password updated. Log in with your new password.</Alert>}
      </LoginForm>
    </AuthShell>
  )
}
