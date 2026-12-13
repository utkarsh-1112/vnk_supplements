import { useAuth } from '../../context/AuthContext'
import './Account.css'

export default function Account() {
  const { user } = useAuth()
  return (
    <div className="container acc">
      <div className="page-title"><h1>My account</h1><p>Your personal details.</p></div>
      <dl className="acc__card">
        <div><dt>Name</dt><dd>{user.name}</dd></div>
        <div><dt>Email</dt><dd>{user.email || '-'}</dd></div>
        <div><dt>Phone</dt><dd>{user.phone || '-'}</dd></div>
        <div><dt>Address</dt><dd>{user.address || '-'}</dd>
        </div>
      </dl>
    </div>
  )
}