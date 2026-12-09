import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { WHY_US } from '../../../data/content'
import useReveal from '../../../hooks/useReveal'
import './WhyChoose.css'

export default function WhyChoose() {
  const ref = useReveal()
  return (
    <section className="section section--tint" id="why">
      <div className="container reveal" ref={ref}>
        <SectionHeading title="Why Families Trust VNK" subtitle="We go above and beyond to deliver the highest quality natural supplements for your family." />
        <div className="why__grid">
          {WHY_US.map((w, i) => (
            <div className="why__card" key={w.title} style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="why__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
