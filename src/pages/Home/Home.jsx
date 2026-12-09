import Hero from '../../components/home/Hero/Hero'
import TrustBar from '../../components/home/TrustBar/TrustBar'
import Categories from '../../components/home/Categories/Categories'
import ProductSection from '../../components/home/ProductSection/ProductSection'
import Reviews from '../../components/home/Reviews/Reviews'
import AppBanner from '../../components/home/AppBanner/AppBanner'
import WhyChoose from '../../components/home/WhyChoose/WhyChoose'
import Faq from '../../components/home/Faq/Faq'
import Newsletter from '../../components/home/Newsletter/Newsletter'
import ServiceStrip from '../../components/home/ServiceStrip/ServiceStrip'
import { CATEGORIES } from '../../data/categories'

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Categories />
      {CATEGORIES.map((c, i) => (
        <ProductSection key={c.slug} category={c.slug} title={c.sectionTitle} subtitle={c.sectionSub} tint={i % 2 === 0} />
      ))}
      <Reviews />
      <AppBanner />
      <WhyChoose />
      <Faq />
      <Newsletter />
      <ServiceStrip />
    </>
  )
}
