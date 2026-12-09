import { useState } from 'react'
import { subscribeNewsletter } from '../../../services/contactService'
import './Newsletter.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | done | error

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try { await subscribeNewsletter(email); setStatus('done'); setEmail('') }
    catch { setStatus('error') }
  }

  return (
    <section className="nl">
      <div className="container nl__inner">
        <h2>Stay Naturally Informed</h2>
        <p>Subscribe to get exclusive offers, wellness tips, and early access to new products. No spam, unsubscribe anytime.</p>
        <form onSubmit={submit}>
          <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button disabled={status === 'loading'}>{status === 'loading' ? '...' : 'Subscribe'}</button>
        </form>
        {status === 'done' && <small className="nl__ok">Thanks for subscribing!</small>}
        {status === 'error' && <small className="nl__err">Something went wrong. Please try again.</small>}
      </div>
    </section>
  )
}
