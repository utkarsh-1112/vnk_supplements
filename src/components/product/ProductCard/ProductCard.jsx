import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../../context/CartContext'
import { formatPrice } from '../../../utils/formatPrice'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { items, addItem, setQty, removeItem } = useCart()
  const inCart = items.find((i) => i.id === product.id)
  const [img, setImg] = useState(0)
  const { id, title, price, comparePrice, soldOut, images, description } = product
  const cat = [].concat(product.category)[0]

  return (
    <article className="pc">
      <Link to={`/products/${id}`} className="pc__media">
        <img src={images[img]} alt={title} loading="lazy" />
        {soldOut && <span className="pc__tag">Sold Out</span>}
      </Link>

      {images.length > 1 && (
        <div className="pc__dots">
          {images.map((_, i) => (
            <button key={i} aria-label={`Image ${i + 1}`} className={i === img ? 'is-on' : ''} onClick={() => setImg(i)} />
          ))}
        </div>
      )}

      <div className="pc__body">
        <span className="pc__cat">{cat}</span>
        <h3><Link to={`/products/${id}`}>{title}</Link></h3>
        <p className="pc__desc">{description}</p>
        <div className="pc__foot">
          <div className="pc__price">
            <strong>{formatPrice(price)}</strong>
            {comparePrice && <s>{formatPrice(comparePrice)}</s>}
          </div>
          {!inCart ? (
            <button className="pc__add" disabled={soldOut} onClick={() => addItem(product)}>
              {soldOut ? 'Sold Out' : 'Add'}
            </button>
          ) : (
            <div className="pc__qty">
              <button aria-label="Decrease quantity" onClick={() => (inCart.qty > 1 ? setQty(id, inCart.qty - 1) : removeItem(id))}>−</button>
              <b key={inCart.qty}>{inCart.qty}</b>
              <button aria-label="Increase quantity" onClick={() => setQty(id, inCart.qty + 1)}>+</button>
            </div>
          )}
        </div>
        {inCart && <button className="pc__rm" onClick={() => removeItem(id)}>Remove</button>}
      </div>
    </article>
  )
}
