import { useState } from 'react'
import { SITE } from '../../data/site'
import { sendContactMessage } from '../../services/contactService'
import '../../components/common/Button/Button.css'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setStatus('loading')
    try { await sendContactMessage(form); setStatus('done'); setForm({ name: '', email: '', message: '' }) }
    catch { setStatus('error') }
  }

  return (
    <div className="container">
      <div className="page-title"><h1>Contact</h1><p>We usually reply within one working day.</p></div>
      <div className="ct">
        <form onSubmit={submit} className="ct__form">
          <input required placeholder="Name" value={form.name} onChange={set('name')} />
          <input required type="email" placeholder="Email" value={form.email} onChange={set('email')} />
          <textarea required rows="6" placeholder="Message" value={form.message} onChange={set('message')} />
          <button className="btn btn--primary" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Send message'}</button>
          {status === 'done' && <small className="ct__ok">Message sent. Thank you!</small>}
          {status === 'error' && <small className="ct__err">Could not send. Please try again.</small>}
        </form>
        <div className="ct__info">
          <p><strong>Phone</strong><br /><a href={SITE.whatsapp}>{SITE.phone}</a></p>
          <p><strong>Email</strong><br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          {SITE.offices.map((o) => <p key={o.label}><strong>{o.label}</strong><br />{o.address}</p>)}
        </div>
      </div>
    </div>
  )
}
