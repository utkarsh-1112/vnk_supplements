import Button from '../../common/Button/Button'
import { SITE } from '../../../data/site'
import useReveal from '../../../hooks/useReveal'
import './AppBanner.css'

export default function AppBanner() {
  const ref = useReveal()
  return (
    <section className="ab reveal" ref={ref}>
      <div className="container ab__inner">
        <span className="ab__tag">Natural Wellness</span>
        <h2>Wellness for the <em>Whole Family</em></h2>
        <p>Premium natural supplements trusted by over 50,000 families. Lab tested, plant based, and crafted with care.</p>
        <Button href={SITE.social.googlePlay} variant="light">Download App</Button>
        <ul className="ab__stats">
          <li>Lab Tested</li><li>4.9/5 Rating</li><li>50K+ Families</li>
        </ul>
      </div>
    </section>
  )
}
