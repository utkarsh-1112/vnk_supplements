import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById } from '../../services/productService'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatPrice'
import '../../components/common/Button/Button.css'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const { addItem } = useCart()
  const [product, setProduct] = useState(undefined)
  const [img, setImg] = useState(0)

  useEffect(() => { setImg(0); getProductById(id).then(setProduct) }, [id])

  if (product === undefined) return <div className="container pd__msg">Loading…</div>
  if (!product) return <div className="container pd__msg">Product not found. <Link to="/">Back home</Link></div>

  return (
    <div className="container pd">
      <div className="pd__gallery">
        <img className="pd__main" src={product.images[img]} alt={product.title} />
        <div className="pd__thumbs">
          {product.images.map((src, i) => (
            <button key={src} className={i === img ? 'is-on' : ''} onClick={() => setImg(i)}><img src={src} alt="" /></button>
          ))}
        </div>
      </div>
      <div className="pd__info">
        <h1>{product.title}</h1>
        <div className="pd__price">
          <strong>{formatPrice(product.price)}</strong>
          {product.comparePrice && <s>{formatPrice(product.comparePrice)}</s>}
        </div>
        <p>{product.description}</p>
        <button className="btn btn--primary" disabled={product.soldOut} onClick={() => addItem(product)}>
          {product.soldOut ? 'Sold Out' : 'Add to cart'}
        </button>
      </div>
    </div>
  )
}
