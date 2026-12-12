import { useEffect, useState } from 'react'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import ProductCard from '../../product/ProductCard/ProductCard'
import { getProducts } from '../../../services/productService'
import useReveal from '../../../hooks/useReveal'
import './ProductSection.css'

export default function ProductSection({ category, title, subtitle, tint }) {
  const [products, setProducts] = useState([])
  const ref = useReveal()

  useEffect(() => { getProducts(category).then((d) => setProducts(Array.isArray(d) ? d : [])) }, [category])

  return (
    <section className={`section ${tint ? 'section--tint' : ''}`}>
      <div className="container reveal" ref={ref}>
        <SectionHeading title={title} subtitle={subtitle} />
        <div className="ps__grid">
          {products.slice(0, 6).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
