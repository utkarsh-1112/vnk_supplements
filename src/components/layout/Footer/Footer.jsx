import { Link } from 'react-router-dom'
import { SITE, NAV_LINKS, POLICY_LINKS } from '../../../data/site'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="container ftr__grid">
        <div className="ftr__about">
          <img src={SITE.logo} alt={SITE.name} className="ftr__logo" />
          <p>Where we empower you to take control of your health. Our mission is to provide convenient, reliable, and comprehensive health insights directly to you.</p>
          {SITE.offices.map((o) => (
            <p key={o.label}><strong>{o.label}:</strong><br />{o.address}</p>
          ))}
          <p><strong>{SITE.company}</strong></p>
        </div>

        <div>
          
          <h4>Shop</h4>
          <ul>
            <li><Link to="/search">Search</Link></li>
            {NAV_LINKS.filter((l) => l.to !== '/' && l.to !== '/blogs').map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Policies</h4>
          <ul>
            {POLICY_LINKS.map((p) => (
              <li key={p}><Link to={`/policies/${p.toLowerCase().replace(/ /g, '-')}`}>{p}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Our Social</h4>
          <ul>
            <li><a href={SITE.social.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
            <li><a href={SITE.social.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href={SITE.social.googlePlay} target="_blank" rel="noreferrer">Google Play</a></li>
          </ul>
        </div>
      </div>
      <div className="container ftr__bottom">
        <span>©2026, VNK™, All rights reserved</span>
      </div>
    </footer>
  )
}
