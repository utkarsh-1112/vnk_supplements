import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import useAddresses from '../../hooks/useAddresses'
import { addressLines } from '../../utils/formatAddress'
import './Account.css'

export default function Account() {
  const { user } = useAuth()
  const { addresses } = useAddresses()
  const main = addresses.find((a) => a.isDefault) || addresses[0]
  const others = addresses.filter((a) => a.id !== main?.id)

  return (
    <div className="page-bg">
      <div className="container acc">
        <div className="page-title"><h1>My account</h1><p>Your personal details.</p></div>

        <dl className="acc__card">
          <div><dt>Name</dt><dd>{user.name}</dd></div>
          <div><dt>Email</dt><dd>{user.email || '-'}</dd></div>
          <div><dt>Phone</dt><dd>{user.phone || '-'}</dd></div>
        </dl>

        {/* Filled in automatically from the address saved on the My address page */}
        <div className="acc__head">
          <h2>Delivery address</h2>
          <Link to="/addresses" state={main ? { editId: main.id } : undefined}>
            {main ? 'Edit' : 'Add an address'}
          </Link>
        </div>

        {main ? (
          <dl className="acc__card">
            <div><dt>Type</dt><dd>{main.label} (Default)</dd></div>
            <div><dt>Name</dt><dd>{main.fullName}</dd></div>
            <div><dt>Phone</dt><dd>{main.phone}</dd></div>
            <div><dt>Address</dt><dd>{[main.line1, main.area].filter(Boolean).join(', ')}</dd></div>
            {main.landmark && <div><dt>Landmark</dt><dd>{main.landmark}</dd></div>}
            <div><dt>City</dt><dd>{main.city || '-'}</dd></div>
            <div><dt>State</dt><dd>{main.state || '-'}</dd></div>
            <div><dt>PIN code</dt><dd>{main.pincode || '-'}</dd></div>
          </dl>
        ) : (
          <div className="acc__card acc__none">You have no saved addresses yet.</div>
        )}

        {others.length > 0 && (
          <>
            <div className="acc__head">
              <h2>Other addresses</h2>
              <Link to="/addresses">Manage</Link>
            </div>
            <div className="acc__others">
              {others.map((a) => (
                <div className="acc__card acc__addr" key={a.id}>
                  <span className="acc__tag">{a.label}</span>
                  <strong>{a.fullName}</strong>
                  <p>{a.line1}<br />{a.city}, {a.country}</p>
                  <small>{a.phone}</small>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}