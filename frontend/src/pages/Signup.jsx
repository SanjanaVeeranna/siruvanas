import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import CheckEmail from '../components/CheckEmail'
import SignupForm from '../components/forms/SignupForm'
import { useAuth } from '../auth/useAuth'
import { btnOutline } from '../styles'

export default function Signup() {
  const { user, ready } = useAuth()
  const navigate = useNavigate()
  const [sentTo, setSentTo] = useState('')

  if (ready && user && !sentTo) return <Navigate to="/account" replace />

  if (sentTo) {
    return (
      <AuthShell title="Check your email" subtitle="One last step">
        <CheckEmail
          email={sentTo}
          action={
            <Link to="/login" className={btnOutline}>
              Go to login
            </Link>
          }
        />
      </AuthShell>
    )
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Track your website or invitation with Siruvanas"
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-rose underline-offset-4 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <SignupForm onLoggedIn={() => navigate('/account', { replace: true })} onSent={setSentTo} onGoLogin={() => navigate('/login')} />
    </AuthShell>
  )
}
