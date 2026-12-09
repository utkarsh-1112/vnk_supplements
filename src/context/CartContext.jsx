import { createContext, useContext, useReducer, useState, useMemo } from 'react'

const CartContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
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
  const [items, dispatch] = useReducer(reducer, [])
  const [open, setOpen] = useState(false)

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
