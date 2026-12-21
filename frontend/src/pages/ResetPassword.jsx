import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell, { Alert } from '../components/AuthShell'
import PasswordField, { StrengthBar } from '../components/PasswordField'
import { resetPassword } from '../api'
import { btn, btnOutline } from '../styles'

// The email link brings people here with a short-lived token in the address bar: /reset-password#access_token=...&type=recovery
function readToken() {
  const h = new URLSearchParams(window.location.hash.replace(/^#/, ''))
  return { token: h.get('type') === 'recovery' ? h.get('access_token') : null, problem: h.get('error_description') }
}

export default function ResetPassword() {
  const [{ token, problem }] = useState(() => readToken())
  const navigate = useNavigate()
  const [form, setForm] = useState({ password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!token) {
    return (
      <AuthShell title="Link expired" subtitle={problem ? problem.replace(/\+/g, ' ') : 'This reset link is missing or no longer valid'}>
        <Link to="/forgot-password" className={btnOutline}>
          Request a new link
        </Link>
      </AuthShell>
    )
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('The two passwords don’t match.')
    setBusy(true)
    try {
      await resetPassword(token, form.password)
      window.history.replaceState(null, '', window.location.pathname) // drop the token from the address bar
      navigate('/login?reset=1', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell title="Set a new password" subtitle="Choose something you haven’t used before">
      <form onSubmit={submit} className="grid gap-4">
        {error && <Alert>{error}</Alert>}
        <PasswordField text="New password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="new-password" />
        <StrengthBar password={form.password} />
        <PasswordField text="Confirm new password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} autoComplete="new-password" />
        <button className={btn} disabled={busy}>
          {busy ? 'Saving…' : 'Update password'}
        </button>
      </form>
    </AuthShell>
  )
}
