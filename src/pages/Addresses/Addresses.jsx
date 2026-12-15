import { useState, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import useAddresses from '../../hooks/useAddresses'
import { addressLines } from '../../utils/formatAddress'
import './Addresses.css'

const EMPTY = {
  fullName: '', phone: '', pincode: '', line1: '', area: '',
  landmark: '', city: '', state: '', label: 'Home', isDefault: false,
}
const LABELS = ['Home', 'Work']

// field name -> label used in the error message
const REQUIRED = {
  fullName: 'Full name',
  phone: 'Mobile number',
  pincode: 'PIN code',
  line1: 'House no. / building / street',
  area: 'Area / locality',
  city: 'City',
  state: 'State',
}

export default function Addresses() {
  const { user } = useAuth()
  const { addresses, save, remove, makeDefault } = useAddresses()
  const [form, setForm] = useState(null)        // null = form closed, object = form open
  const [error, setError] = useState('')
  const { state } = useLocation()
  const opened = useRef(false)

  // Arrived from "Edit" on the My account page: open that address in the form straight away
  useEffect(() => {
    if (opened.current || !state?.editId) return
    const target = addresses.find((a) => a.id === state.editId)
    if (target) { opened.current = true; setForm({ ...EMPTY, ...target }) }
  }, [state, addresses])

  const openNew = () => {
    setError('')
    setForm({
      ...EMPTY,
      fullName: user.name,
      phone: (user.phone || '').replace(/\D/g, '').slice(-10),
      isDefault: addresses.length === 0,
    })
  }
  const openEdit = (a) => { setError(''); setForm({ ...EMPTY, ...a }) }
  const close = () => { setForm(null); setError('') }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const setDigits = (key) => (e) => setForm({ ...form, [key]: e.target.value.replace(/\D/g, '') })

  const submit = (e) => {
    e.preventDefault()
    const missing = Object.keys(REQUIRED).find((k) => !String(form[k] || '').trim())
    if (missing) return setError(`${REQUIRED[missing]} is required.`)
    if (form.phone.length < 7) return setError('Please enter a valid mobile number.')
    if (form.pincode.length < 4) return setError('Please enter a valid PIN code.')
    save(form)
    close()
  }

  const handleDelete = (id) => { if (window.confirm('Delete this address?')) remove(id) }

  return (
    <div className="page-bg">
      <div className="container adr">
        <div className="page-title"><h1>My address</h1><p>Where we deliver your orders.</p></div>

        {!form && <button className="adr__add" onClick={openNew}>+ Add new address</button>}

        {form && (
          <form className="adr__form" onSubmit={submit} noValidate>
            <div className="adr__formhead">
              <div>
                <h2>{form.id ? 'Edit Address' : 'Add New Address'}</h2>
                <p>Enter your delivery details below.</p>
              </div>
              <button type="button" className="adr__x" onClick={close} aria-label="Close">✕</button>
            </div>

            <div className="adr__fields">
              <label>Full Name <b>*</b>
                <input value={form.fullName} onChange={set('fullName')} autoComplete="name" />
              </label>
              <label>Mobile Number <b>*</b>
                <input value={form.phone} onChange={setDigits('phone')} inputMode="numeric" maxLength={12} autoComplete="tel-national" />
              </label>
              <label>PIN Code <b>*</b>
                <input value={form.pincode} onChange={setDigits('pincode')} inputMode="numeric" maxLength={10} autoComplete="postal-code" />
              </label>
              <label>House No. / Building / Street <b>*</b>
                <input value={form.line1} onChange={set('line1')} autoComplete="address-line1" />
              </label>
              <label>Area / Locality <b>*</b>
                <input value={form.area} onChange={set('area')} autoComplete="address-line2" />
              </label>
              <label>Landmark
                <input value={form.landmark} onChange={set('landmark')} />
              </label>
              <label>City <b>*</b>
                <input value={form.city} onChange={set('city')} autoComplete="address-level2" />
              </label>
              <label>State <b>*</b>
                <input value={form.state} onChange={set('state')} autoComplete="address-level1" />
              </label>
            </div>

            <div className="adr__as">
              <span>Save Address As</span>
              <div className="adr__chips">
                {LABELS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={form.label === l}
                    className={form.label === l ? 'is-on' : ''}
                    onClick={() => setForm({ ...form, label: l })}
                  >{l}</button>
                ))}
              </div>
            </div>

            <label className="adr__check">
              <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />
              Make this my default delivery address
            </label>

            {error && <p className="adr__error" role="alert">{error}</p>}

            <div className="adr__actions">
              <button type="button" className="adr__cancel" onClick={close}>Cancel</button>
              <button className="adr__save">{form.id ? 'Update Address' : 'Save Address'}</button>
            </div>
          </form>
        )}

        {!form && addresses.length === 0 && (
          <div className="adr__empty"><p>You have no saved addresses yet.</p></div>
        )}

        {!form && (
          <div className="adr__grid">
            {addresses.map((a) => (
              <article className="adr__card" key={a.id}>
                <div className="adr__top">
                  <span className="adr__tag">{a.label}</span>
                  {a.isDefault && <span className="adr__def">Default</span>}
                </div>
                <strong>{a.fullName}</strong>
                <p>
                  {addressLines(a).map((line, i) => (
                    <span key={i}>{i > 0 && <br />}{line}</span>
                  ))}
                </p>
                <small>{a.phone}</small>
                <div className="adr__links">
                  <button onClick={() => openEdit(a)}>Edit</button>
                  <button onClick={() => handleDelete(a.id)}>Delete</button>
                  {!a.isDefault && <button onClick={() => makeDefault(a.id)}>Make default</button>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}