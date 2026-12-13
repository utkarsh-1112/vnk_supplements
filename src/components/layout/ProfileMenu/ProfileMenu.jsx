import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'
import './ProfileMenu.css'

const LINKS = [
  { label: 'My account', to: '/account' },
  { label: 'My orders', to: '/orders' },
  { label: 'My address', to: '/addresses' },
]

export default function ProfileMenu() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)      // used for touch screens; desktop opens on hover
  const box = useRef(null)

  // close when clicking outside
  useEffect(() => {
    const close = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const handleLogout = () => {
    signOut()
    setOpen(false)
    navigate('/')
  }

  return (
    <div className={`pm ${open ? 'is-open' : ''}`} ref={box}>
      <button className="pm__btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="pm__avatar">{user.name.charAt(0).toUpperCase()}</span>
        <span className="pm__name">{user.name}</span>
      </button>

      <div className="pm__drop" role="menu">
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to} role="menuitem" onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <button role="menuitem" className="pm__logout" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  )
}