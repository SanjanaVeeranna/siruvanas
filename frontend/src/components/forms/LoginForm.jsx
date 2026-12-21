import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert } from '../AuthShell'
import PasswordField from '../PasswordField'
import { useAuth } from '../../auth/useAuth'
import { btn, field, label } from '../../styles'

// Used by both the /login page and the login popup.
export default function LoginForm({ onSuccess, onNavigate, children, autoFocus = false }) {
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(form.email.trim(), form.password)
      onSuccess?.()
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      {children}
      {error && <Alert>{error}</Alert>}
      <label className={label}>
        Email
        <input
          className={field}
          type="email"
          required
          autoFocus={autoFocus}
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@example.com"
        />
      </label>
      <PasswordField
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        autoComplete="current-password"
        aside={
          <Link to="/forgot-password" onClick={onNavigate} className="text-[.78rem] font-medium tracking-normal text-rose normal-case hover:underline">
            Forgot password?
          </Link>
        }
      />
      <button className={btn} disabled={busy}>
        {busy ? 'Logging in…' : 'Log in'}
      </button>
    </form>
  )
}
