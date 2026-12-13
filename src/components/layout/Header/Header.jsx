import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV_LINKS, SITE } from '../../../data/site'
import { useAuth } from '../../../context/AuthContext'
import ProfileMenu from '../ProfileMenu/ProfileMenu'
import { useCart } from '../../../context/CartContext'
import './Header.css'

export default function Header() {
  const [menu, setMenu] = useState(false)
  const { count, openCart } = useCart()
  const { isLoggedIn, loading } = useAuth()

  return (
    <header className="hdr">
      <div className="container hdr__row">
        <button className="hdr__burger" aria-label="Menu" onClick={() => setMenu(!menu)}>
          <span /><span /><span />
        </button>
        <Link to="/" className="hdr__logo"><img src={SITE.logo} alt={SITE.name} /></Link>

        <nav className={`hdr__nav ${menu ? 'is-open' : ''}`}>
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setMenu(false)}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="hdr__actions">
          <Link to="/search" aria-label="Search">Search</Link>
          <button className="hdr__cart" onClick={openCart} aria-label="Open cart">
            Cart
            {count > 0 && <span key={count} className="hdr__badge">{count}</span>}
          </button>
          {loading ? null : isLoggedIn ? <ProfileMenu /> : <Link to="/login" aria-label="Log in">Log in</Link>}
        </div>
      </div>
    </header>
  )
}
