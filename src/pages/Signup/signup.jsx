import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../../services/authService'
import '../Login/Login.css'      // shared card / input / button styles
import './Signup.css'            // signup-only styles

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')

    setLoading(true)
    try {
      await register({ name: form.name, email: form.email, password: form.password })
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
            Password
            <div className="auth__pw">
              <input
                type={showPw ? 'text' : 'password'}
                required
                placeholder="At least 6 characters"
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