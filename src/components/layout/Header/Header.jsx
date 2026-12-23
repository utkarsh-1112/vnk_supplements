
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

        {/* Hamburger */}
        <button
          className="hdr__burger"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Centered Logo */}
        <Link to="/" className="hdr__logo">
          <img src={SITE.logo} alt={SITE.name} />
        </Link>

        {/* Navigation */}
        <nav className={`hdr__nav ${menu ? 'is-open' : ''}`}>
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setMenu(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="hdr__actions">

          {/* Search */}
          <Link
            to="/search"
            className="hdr__action"
            aria-label="Search"
            title="Search"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>
            <span>Search</span>
          </Link>

          {/* Cart */}
          <button
            className="hdr__cart hdr__action"
            onClick={openCart}
            aria-label={`Open cart (${count} items)`}
            title="Cart"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3h2l2.4 11.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.6L22 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>

            <span>Cart</span>

            {count > 0 && (
              <span key={count} className="hdr__badge">
                {count}
              </span>
            )}
          </button>

          {/* Login / Profile */}
          {loading ? null : isLoggedIn ? (
            <div className="hdr__profile">
              <ProfileMenu />
            </div>
          ) : (
            <Link
              to="/login"
              className="hdr__action"
              aria-label="Log in"
              title="Log in"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
              </svg>
              <span>Log in</span>
            </Link>
          )}

        </div>
      </div>
    </header>
  )
}
