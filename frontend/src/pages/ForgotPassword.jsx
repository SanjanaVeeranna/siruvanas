import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthShell, { Alert } from '../components/AuthShell'
import { forgotPassword } from '../api'
import { btn, field, label } from '../styles'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await forgotPassword(email.trim())
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell
      title="Forgot password?"
      subtitle="We’ll email you a link to set a new one"
      footer={
        <Link to="/login" className="font-semibold text-rose underline-offset-4 hover:underline">
          ← Back to login
        </Link>
      }
    >
      {done ? (
        <Alert kind="success">If an account exists for <strong>{email}</strong>, a reset link is on its way. It can take a minute, so check spam too.</Alert>
      ) : (
        <form onSubmit={submit} className="grid gap-4">
          {error && <Alert>{error}</Alert>}
          <label className={label}>
            Email
            <input className={field} type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </label>
          <button className={btn} disabled={busy}>
            {busy ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
      )}
    </AuthShell>
  )
}
