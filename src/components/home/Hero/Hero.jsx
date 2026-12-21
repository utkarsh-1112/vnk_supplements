import useSectionProgress from '../../../hooks/useSectionProgress'
import HeroAnimation from './HeroAnimation'
import './Hero.css'

export default function Hero() {
  // progress = 0..1 while the page scrolls through the (tall) hero section
  const [ref, progress] = useSectionProgress()

  return (
    <section className="hero" ref={ref}>
      <div className="hero__sticky">
        <HeroAnimation progress={progress} />
        <div className="hero__float hero__float--a">⭐ Rated 4.9/5</div>
        <div className="hero__float hero__float--b">Trusted by 2k+ Families</div>
      </div>
    </section>
  )
}