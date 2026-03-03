import { createContext, useContext, useReducer } from 'react'

const CartContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const ex = state.items.find(i => i._id === action.product._id)
      if (ex) return { ...state, items: state.items.map(i => i._id === action.product._id ? { ...i, qty: i.qty + 1 } : i) }
      return { ...state, items: [...state.items, { ...action.product, qty: 1 }] }
    }
    case 'REMOVE':    return { ...state, items: state.items.filter(i => i._id !== action.id) }
    case 'UPDATE_QTY': {
      if (action.qty <= 0) return { ...state, items: state.items.filter(i => i._id !== action.id) }
      return { ...state, items: state.items.map(i => i._id === action.id ? { ...i, qty: action.qty } : i) }
    }
    case 'CLEAR':     return { ...state, items: [] }
    default:          return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] })
  const addToCart     = p  => dispatch({ type: 'ADD', product: p })
  const removeFromCart= id => dispatch({ type: 'REMOVE', id })
  const updateQty     = (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty })
  const clearCart     = ()  => dispatch({ type: 'CLEAR' })
  const subtotal      = state.items.reduce((s,i) => s + i.price * i.qty, 0)
  const discount      = Math.round(subtotal * 0.10)
  const total         = subtotal - discount
  const totalItems    = state.items.reduce((s,i) => s + i.qty, 0)
  return (
    <CartContext.Provider value={{ items:state.items, subtotal, discount, total, totalItems, addToCart, removeFromCart, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
