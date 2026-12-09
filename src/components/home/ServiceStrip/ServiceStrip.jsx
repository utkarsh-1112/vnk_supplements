import { SERVICES } from '../../../data/content'
import './ServiceStrip.css'

export default function ServiceStrip() {
  return (
    <section className="ss">
      <div className="container ss__grid">
        {SERVICES.map((s) => (
          <div key={s.title}><h4>{s.title}</h4><p>{s.text}</p></div>
        ))}
      </div>
    </section>
  )
}
