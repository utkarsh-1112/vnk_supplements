import { createContext, useContext, useReducer, useState, useMemo, useEffect } from 'react'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

const GUEST_KEY = 'cart:guest'

// One saved cart per logged-in user, plus one for visitors who are not logged in.
const keyFor = (user) => (user ? `cart:${(user.email || user.phone || '').toLowerCase()}` : GUEST_KEY)

const readCart = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}

// Adds the items of `extra` into `base` (same product -> quantities add up).
const mergeCarts = (base, extra) => {
  const map = new Map(base.map((i) => [i.id, { ...i }]))
  extra.forEach((i) => {
    const found = map.get(i.id)
    if (found) found.qty += i.qty
    else map.set(i.id, { ...i })
  })
  return [...map.values()]
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET':
      return action.items
    case 'ADD': {
      const found = state.find((i) => i.id === action.product.id)
      if (found) return state.map((i) => (i.id === found.id ? { ...i, qty: i.qty + 1 } : i))
      return [...state, { ...action.product, qty: 1 }]
    }
    case 'SET_QTY':
      return state.map((i) => (i.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i))
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const { user, loading } = useAuth()
  const cartKey = keyFor(user)

  const [items, dispatch] = useReducer(reducer, [])
  const [open, setOpen] = useState(false)
  const [loadedKey, setLoadedKey] = useState(null)      // which saved cart is currently on screen

  // When the logged-in user changes (login / logout / first page load), switch to THAT user's cart.
  useEffect(() => {
    if (loading) return                                  // still checking the saved login

    let next = readCart(cartKey)

    // Visitor logs in: bring the items they added as a guest into their own cart
    if (loadedKey === GUEST_KEY && cartKey !== GUEST_KEY) {
      next = mergeCarts(next, items)
      localStorage.removeItem(GUEST_KEY)
    }

    dispatch({ type: 'SET', items: next })
    setOpen(false)
    setLoadedKey(cartKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartKey, loading])

  // Save every change, but only into the cart that is on screen (never into someone else's)
  useEffect(() => {
    if (loadedKey !== cartKey) return
    localStorage.setItem(cartKey, JSON.stringify(items))
  }, [items, cartKey, loadedKey])

  const value = useMemo(() => ({
    items,
    open,
    openCart: () => setOpen(true),
    closeCart: () => setOpen(false),
    addItem: (product) => { dispatch({ type: 'ADD', product }); setOpen(true) },
    setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
    removeItem: (id) => dispatch({ type: 'REMOVE', id }),
    clear: () => dispatch({ type: 'CLEAR' }),
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((n, i) => n + i.qty * i.price, 0),
  }), [items, open])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)