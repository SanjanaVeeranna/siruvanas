// Thin API client for the FastAPI backend (cookies carry the login session, so we send credentials).
// In dev, vite proxies /api to FastAPI (http://localhost:8000). Set VITE_API_URL if the API lives elsewhere.

const BASE = import.meta.env.VITE_API_URL || ''

function messageFrom(data) {
  const d = data?.detail
  if (typeof d === 'string') return d
  if (Array.isArray(d) && d.length) {
    const loc = (d[0].loc || []).join('.')
    if (loc.includes('email')) return 'Please enter a valid email address.'
    if (loc.includes('password')) return 'Password must be at least 8 characters.'
    if (loc.includes('name')) return 'Please enter your name.'
    return 'Please check the details you entered.'
  }
  return 'Something went wrong. Please try again.'
}

async function request(method, path, body) {
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      credentials: 'include',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw Object.assign(new Error('Can’t reach the server. Please check your connection and try again.'), { status: 0 })
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new Error(messageFrom(data)), { status: res.status })
  return data
}

const post = (path, body) => request('POST', path, body ?? {})

// ---- forms ----
export const sendEnquiry = (data) => post('/api/enquiries', data)
export const sendRsvp = (data) => post('/api/rsvp', data)

// ---- auth ----
export const signup = (data) => post('/api/auth/signup', data)
export const login = (data) => post('/api/auth/login', data)
export const logout = () => post('/api/auth/logout')
export const refreshSession = () => post('/api/auth/refresh')
export const getMe = () => request('GET', '/api/auth/me')
export const forgotPassword = (email) => post('/api/auth/forgot-password', { email })
export const resetPassword = (access_token, password) => post('/api/auth/reset-password', { access_token, password })
