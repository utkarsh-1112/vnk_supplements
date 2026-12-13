import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { getCurrentCustomer, logout as clearSession } from '../services/authService'

const AuthContext = createContext(null)
const hasToken = () => !!sessionStorage.getItem('access_token')

// Turn whatever /auth/me returns into { name, email, phone }.
export function toUser(response = {}) {
  const c = response.customer || response.user || response.data || response
  const email = c.email || ''
  const phone = c.phone || c.mobile || ''
  const joined = [c.first_name || c.firstName, c.last_name || c.lastName].filter(Boolean).join(' ')
  const name = c.name || c.full_name || c.fullName || joined || (email ? email.split('@')[0] : phone) || 'My account'
  return { name, email, phone }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(hasToken())     // true while we check a saved login

  // Ask the backend who is logged in (GET /auth/me) and remember the answer.
  const loadCustomer = useCallback(async () => {
    const customer = await getCurrentCustomer()
    const u = toUser(customer)
    setUser(u)
    return u
  }, [])

  // On page load / refresh: if a token is saved, restore the user. If it is expired, log out quietly.
  useEffect(() => {
    if (!hasToken()) return
    loadCustomer()
      .catch(() => { clearSession(); setUser(null) })
      .finally(() => setLoading(false))
  }, [loadCustomer])

  const value = useMemo(() => ({
    user,
    loading,
    isLoggedIn: !!user,
    loadCustomer,
    signOut: () => { clearSession(); setUser(null) },
  }), [user, loading, loadCustomer])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)