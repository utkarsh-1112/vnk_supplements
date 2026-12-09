import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { REVIEWS } from '../../../data/content'
import useReveal from '../../../hooks/useReveal'
import './Reviews.css'

export default function Reviews() {
  const ref = useReveal()
  return (
    <section className="section">
      <div className="container reveal" ref={ref}>
        <SectionHeading title="Our Happy Clients" subtitle="4.9/5 from 2,000+ reviews" />
        <div className="rv__grid">
          {REVIEWS.map((r) => (
            <figure className="rv__card" key={r.name}>
              <div className="rv__stars">★★★★★</div>
              <h4>{r.product}</h4>
              <blockquote>“{r.text}”</blockquote>
              <figcaption>
                <span className="rv__avatar">{r.name[0]}</span>
                <b>{r.name}</b> <small>Verified</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
