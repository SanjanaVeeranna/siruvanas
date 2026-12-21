import { useState } from 'react'
import { Alert } from '../AuthShell'
import PasswordField, { StrengthBar } from '../PasswordField'
import { useAuth } from '../../auth/useAuth'
import { btn, field, label } from '../../styles'

// Used by both the /signup page and the popup. onLoggedIn: account is ready. onSent(email): confirmation email sent.
export default function SignupForm({ onLoggedIn, onSent, onGoLogin, autoFocus = false }) {
  const { signup } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('The two passwords don’t match.')
    setBusy(true)
    try {
      const res = await signup(form.name.trim(), form.email.trim(), form.password)
      if (res.status === 'logged_in') onLoggedIn?.()
      else onSent?.(form.email.trim())
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      {error && (
        <Alert>
          {error}
          {error.includes('already exists') && onGoLogin && (
            <>
              {' '}
              <button type="button" onClick={onGoLogin} className="cursor-pointer font-semibold underline">
                Log in
              </button>
            </>
          )}
        </Alert>
      )}
      <label className={label}>
        Your name
        <input className={field} required autoFocus={autoFocus} maxLength={80} autoComplete="name" value={form.name} onChange={set('name')} placeholder="Ananya" />
      </label>
      <label className={label}>
        Email
        <input className={field} type="email" required autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
      </label>
      <PasswordField value={form.password} onChange={set('password')} autoComplete="new-password" placeholder="At least 8 characters" />
      <StrengthBar password={form.password} />
      <PasswordField text="Confirm password" value={form.confirm} onChange={set('confirm')} autoComplete="new-password" />
      <button className={btn} disabled={busy}>
        {busy ? 'Creating account…' : 'Create account'}
      </button>
    </form>
  )
}
