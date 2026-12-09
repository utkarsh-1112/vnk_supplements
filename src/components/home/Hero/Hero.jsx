import Button from '../../common/Button/Button'
import { SITE } from '../../../data/site'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="hero__pill">100% Natural Ingredients</span>
          <h1>Wellness for the <em>Whole Family</em></h1>
          <p>Discover premium, naturally-sourced supplements designed for men, women, and kids. Because your family deserves the very best nature has to offer.</p>
          <div className="hero__cta">
            <Button to="/collections/all">Explore Products</Button>
            <Button to="/#why" variant="ghost">Learn More</Button>
          </div>
        </div>

        <div className="hero__visual">
          <img src={SITE.heroImage} alt="Wellness for the Whole Family" />
          <div className="hero__float hero__float--a">⭐ Rated 4.9/5</div>
          <div className="hero__float hero__float--b">Trusted by 50K+ Families</div>
        </div>
      </div>
    </section>
  )
}
