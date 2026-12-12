import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ProductCard from '../../components/product/ProductCard/ProductCard'
import { getProducts } from '../../services/productService'
import { CATEGORIES } from '../../data/categories'
import './Collection.css'

export default function Collection() {
  const { slug } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const cat = CATEGORIES.find((c) => c.slug === slug)

  useEffect(() => {
    setLoading(true)
    getProducts(slug === 'all' ? undefined : slug).then((d) => setProducts(Array.isArray(d) ? d : [])).finally(() => setLoading(false))
    }, [slug])

  return (
    <div className="container">
      <div className="page-title">
        <h1>{cat ? cat.title : 'All Products'}</h1>
        <p>{cat ? cat.tagline : 'Natural supplements for the whole family'}</p>
      </div>
      {loading ? <p>Loading…</p> : (
        <div className="col__grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  )
}
