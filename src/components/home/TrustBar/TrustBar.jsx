import { TRUST_BADGES } from '../../../data/content'
import './TrustBar.css'

export default function TrustBar() {
  const row = [...TRUST_BADGES, ...TRUST_BADGES, ...TRUST_BADGES, ...TRUST_BADGES]
  return (
    <div className="tb" aria-label="Quality promises">
      <div className="tb__track">
        {[...row, ...row].map((b, i) => (
          <div className="tb__item" key={i}><strong>{b.title}</strong><span>{b.sub}</span></div>
        ))}
      </div>
    </div>
  )
}
