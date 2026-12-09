import { Link } from 'react-router-dom'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { CATEGORIES } from '../../../data/categories'
import useReveal from '../../../hooks/useReveal'
import './Categories.css'

export default function Categories() {
  const ref = useReveal()
  return (
    <section className="section">
      <div className="container reveal" ref={ref}>
        <SectionHeading title="Shop by Category" subtitle="Find the perfect wellness solution tailored for every member of your family" />
        <div className="cat__grid">
          {CATEGORIES.map((c) => (
            <Link to={`/collections/${c.slug}`} className="cat__card" key={c.slug}>
              <span className="cat__count">{c.count} Products</span>
              <h3>{c.title}</h3>
              <p>{c.tagline}</p>
              <span className="cat__link">Shop Now</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
