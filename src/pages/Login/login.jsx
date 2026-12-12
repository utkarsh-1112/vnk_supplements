import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../services/authService'
import { COUNTRY_CODES } from '../../data/countryCodes'
import { toE164, isValidPhone } from '../../utils/phone'
import { getCurrentCustomer } from '@/services/authService'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [method, setMethod] = useState('email')              // 'email' | 'phone'
  const [form, setForm] = useState({ email: '', countryCode: '+971', phone: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  // phone box accepts digits only
  const setPhone = (e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })

  const switchMethod = (m) => {
    setMethod(m)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // build the credentials the backend expects
    let credentials
    if (method === 'email') {
      credentials = { email: form.email.trim(), password: form.password }
    } else {
      const digits = form.phone.replace(/^0+/, '')            // drop leading zero
      if (digits.length < 7 || digits.length > 12) {
        setError('Please enter a valid phone number.')
        return
      }
      credentials = { phone: `${form.countryCode}${digits}`, password: form.password }
    }

    setLoading(true)
    try {
      const result = await login(credentials)

      const customer = await getCurrentCustomer()

      console.log('Login response:', result)
      console.log('Authenticated customer:', customer)

      navigate('/')
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth">
      <div className="auth__card">
        <h1>Welcome back</h1>
        <p className="auth__sub">Log in to your VNK account.</p>

        {/* Email / Phone switch */}
        <div className="auth__tabs" role="tablist">
          <button type="button" role="tab" aria-selected={method === 'email'}
            className={method === 'email' ? 'is-on' : ''} onClick={() => switchMethod('email')}>Email</button>
          <button type="button" role="tab" aria-selected={method === 'phone'}
            className={method === 'phone' ? 'is-on' : ''} onClick={() => switchMethod('phone')}>Phone</button>
        </div>

        <form onSubmit={handleSubmit} className="auth__form" noValidate>
          {method === 'email' ? (
            <label>
              Email
              <input type="email" required placeholder="you@example.com"
                value={form.email} onChange={set('email')} autoComplete="email" />
            </label>
          ) : (
            <label>
              Phone number
              <div className="auth__phone">
                <select value={form.countryCode} onChange={set('countryCode')} aria-label="Country code">
                  {COUNTRY_CODES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
                </select>
                <input type="tel" inputMode="numeric" required placeholder="50 123 4567"
                  value={form.phone} onChange={setPhone} autoComplete="tel-national" />
              </div>
            </label>
          )}

          <label>
            Password
            <div className="auth__pw">
              <input
                type={showPw ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={form.password}
                onChange={set('password')}
                autoComplete="current-password"
              />
              <button type="button" onClick={() => setShowPw(!showPw)}>{showPw ? 'Hide' : 'Show'}</button>
            </div>
          </label>

          <Link to="/forgot-password" className="auth__forgot">Forgot password?</Link>

          {error && <p className="auth__error" role="alert">{error}</p>}

          <button className="auth__submit" disabled={loading}>
            {loading ? 'Please wait…' : 'Log in'}
          </button>
        </form>

        <p className="auth__switch">
          New to VNK? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  )
}