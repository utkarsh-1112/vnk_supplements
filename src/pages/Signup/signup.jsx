import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../../services/authService'
import { COUNTRY_CODES } from '../../data/countryCodes'
import { toE164, isValidPhone } from '../../utils/phone'
import '../Login/Login.css'      // shared card / input / button / phone styles
import './Signup.css'            // signup-only styles

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', email: '', countryCode: '+971', phone: '', password: '', confirm: '',
  })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const setPhone = (e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })   // digits only

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!isValidPhone(form.phone)) return setError('Please enter a valid phone number.')
    if (form.password.length < 8) return setError('Password must be at least 8 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')

    setLoading(true)
    try {
      await register({
        full_name: form.name.trim(),
        email: form.email.trim(),
        phone: toE164(form.countryCode, form.phone),     // e.g. "+971501234567"
        password: form.password,
      })
      navigate('/login')               // after signing up, go to login
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth">
      <div className="auth__card">
        <h1>Create account</h1>
        <p className="auth__sub">Join VNK for natural wellness delivered to your door.</p>

        <form onSubmit={handleSubmit} className="auth__form" noValidate>
          <label>
            Full name
            <input type="text" required placeholder="Your name" value={form.name} onChange={set('name')} autoComplete="name" />
          </label>

          <label>
            Email
            <input type="email" required placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
          </label>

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
          <small className="signup__hint">You can log in with either your email or your phone number.</small>

          <label>
            Password
            <div className="auth__pw">
              <input
                type={showPw ? 'text' : 'password'}
                required
                placeholder="At least 8 characters"
                value={form.password}
                onChange={set('password')}
                autoComplete="new-password"
              />
              <button type="button" onClick={() => setShowPw(!showPw)}>{showPw ? 'Hide' : 'Show'}</button>
            </div>
          </label>

          <label>
            Confirm password
            <input
              type={showPw ? 'text' : 'password'}
              required
              placeholder="Repeat your password"
              value={form.confirm}
              onChange={set('confirm')}
              autoComplete="new-password"
            />
          </label>

          {error && <p className="auth__error" role="alert">{error}</p>}

          <button className="auth__submit" disabled={loading}>
            {loading ? 'Please wait…' : 'Sign up'}
          </button>

          <p className="signup__terms">By signing up you agree to our Terms of service and Privacy policy.</p>
        </form>

        <p className="auth__switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  )
}