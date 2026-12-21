import { useCallback, useEffect, useMemo, useState } from 'react'
import * as api from '../api'
import { AuthContext } from './context'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false) // false until we know whether someone is logged in

  // On page load: ask who's logged in. If the short-lived session expired, try to renew it once.
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      let u = null
      try {
        u = await api.getMe()
      } catch (e) {
        if (e.status === 401) {
          try {
            await api.refreshSession()
            u = await api.getMe()
          } catch {
            u = null
          }
        }
      }
      if (!cancelled) {
        setUser(u)
        setReady(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const { user } = await api.login({ email, password })
    setUser(user)
    return user
  }, [])

  const signup = useCallback(async (name, email, password) => {
    const res = await api.signup({ name, email, password })
    if (res.status === 'logged_in') setUser(res.user)
    return res
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.logout()
    } finally {
      setUser(null)
    }
  }, [])

  const value = useMemo(() => ({ user, ready, login, signup, logout }), [user, ready, login, signup, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
