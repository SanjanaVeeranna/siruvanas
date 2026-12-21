import { useState } from 'react'
import { Icon } from './ui'
import { field, label } from '../styles'

export default function PasswordField({ text = 'Password', value, onChange, autoComplete, placeholder, aside }) {
  const [show, setShow] = useState(false)
  return (
    <label className={label}>
      <span className="flex items-center justify-between">
        {text}
        {aside}
      </span>
      <span className="relative block">
        <input
          className={`${field} pr-12`}
          type={show ? 'text' : 'password'}
          required
          minLength={8}
          maxLength={72}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer p-1 text-muted"
        >
          <Icon name={show ? 'eyeoff' : 'eye'} size={20} />
        </button>
      </span>
    </label>
  )
}

// 0-4 score for the little strength bar
function passwordScore(p) {
  let s = 0
  if (p.length >= 8) s++
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++
  if (/\d/.test(p)) s++
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 12) s++
  return s
}

export function StrengthBar({ password }) {
  if (!password) return null
  const s = passwordScore(password)
  const colours = ['bg-[#d9726f]', 'bg-[#d9726f]', 'bg-[#e0a458]', 'bg-sage-deep', 'bg-sage-deep']
  const words = ['', 'Weak', 'Fair', 'Good', 'Strong']
  return (
    <div className="-mt-1.5" aria-live="polite">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={`h-1 flex-1 rounded-full ${i <= s ? colours[s] : 'bg-line'}`} />
        ))}
      </div>
      <p className="mt-1 mb-0 text-xs text-muted">{words[s]} {s < 3 && '· use 8+ characters with upper & lower case and a number'}</p>
    </div>
  )
}
