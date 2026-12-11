import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login, register } from '../../services/authService'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')            // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const isSignup = mode === 'signup'
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const switchMode = () => {
    setMode(isSignup ? 'login' : 'signup')
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    try {
      if (isSignup) await register(form)
      else await login(form.email, form.password)
      navigate('/')                                    // go to home after success
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth">
      <div className="auth__card">
        <h1>{isSignup ? 'Create account' : 'Welcome back'}</h1>
        <p className="auth__sub">
          {isSignup ? 'Join VNK for natural wellness delivered to your door.' : 'Log in to your VNK account.'}
        </p>

        <form onSubmit={handleSubmit} className="auth__form" noValidate>
          {isSignup && (
            <label>
              Full name
              <input type="text" required placeholder="Your name" value={form.name} onChange={set('name')} />
            </label>
          )}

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
                placeholder="••••••••"
                value={form.password}
                onChange={set('password')}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
              />
              <button type="button" onClick={() => setShowPw(!showPw)}>{showPw ? 'Hide' : 'Show'}</button>
            </div>
          </label>

          {!isSignup && <Link to="/forgot-password" className="auth__forgot">Forgot password?</Link>}

          {error && <p className="auth__error" role="alert">{error}</p>}

          <button className="auth__submit" disabled={loading}>
            {loading ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}
          </button>
        </form>

        <p className="auth__switch">
          {isSignup ? 'Already have an account?' : 'New to VNK?'}{' '}
          <button type="button" onClick={switchMode}>{isSignup ? 'Log in' : 'Create an account'}</button>
        </p>
      </div>
    </section>
  )
}