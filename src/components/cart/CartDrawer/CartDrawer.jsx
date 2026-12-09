import { useCart } from '../../../context/CartContext'
import { formatPrice } from '../../../utils/formatPrice'
import { createOrder } from '../../../services/orderService'
import '../../common/Button/Button.css'
import './CartDrawer.css'

export default function CartDrawer() {
  const { items, open, closeCart, setQty, removeItem, total, clear } = useCart()

  const checkout = async () => {
    try {
      const { orderId } = await createOrder(items.map(({ id, qty }) => ({ id, qty })))
      clear(); closeCart(); alert(`Order placed: ${orderId}`)
    } catch (e) { alert(e.message) }
  }

  return (
    <>
      <div className={`cd__overlay ${open ? 'is-open' : ''}`} onClick={closeCart} />
      <aside className={`cd ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <header className="cd__head">
          <h3>Your cart</h3>
          <button onClick={closeCart} aria-label="Close cart">✕</button>
        </header>

        <div className="cd__list">
          {items.length === 0 && <p className="cd__empty">Your cart is empty.</p>}
          {items.map((i) => (
            <div className="cd__item" key={i.id}>
              <img src={i.images[0]} alt="" />
              <div>
                <h4>{i.title}</h4>
                <span>{formatPrice(i.price)}</span>
                <div className="cd__qty">
                  <button onClick={() => setQty(i.id, i.qty - 1)}>−</button>
                  <b>{i.qty}</b>
                  <button onClick={() => setQty(i.id, i.qty + 1)}>+</button>
                  <button className="cd__rm" onClick={() => removeItem(i.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <footer className="cd__foot">
            <div><span>Total</span><strong>{formatPrice(total)}</strong></div>
            <button className="btn btn--primary" onClick={checkout}>Check out</button>
            <button className="cd__cont" onClick={closeCart}>Continue shopping</button>
          </footer>
        )}
      </aside>
    </>
  )
}
