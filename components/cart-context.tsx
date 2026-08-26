'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react'

export type CartItem = {
  slug: string
  name: string
  price: number
  image: string
  size: string
  quantity: number
}

type CartState = { items: CartItem[] }

type CartAction =
  | { type: 'add'; item: CartItem }
  | { type: 'remove'; slug: string; size: string }
  | { type: 'setQuantity'; slug: string; size: string; quantity: number }
  | { type: 'clear' }
  | { type: 'hydrate'; items: CartItem[] }

const STORAGE_KEY = 'elmoure-cart'

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'hydrate':
      return { items: action.items }
    case 'add': {
      const existing = state.items.find(
        (i) => i.slug === action.item.slug && i.size === action.item.size,
      )
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.slug === action.item.slug && i.size === action.item.size
              ? { ...i, quantity: i.quantity + action.item.quantity }
              : i,
          ),
        }
      }
      return { items: [...state.items, action.item] }
    }
    case 'remove':
      return {
        items: state.items.filter(
          (i) => !(i.slug === action.slug && i.size === action.size),
        ),
      }
    case 'setQuantity':
      return {
        items: state.items
          .map((i) =>
            i.slug === action.slug && i.size === action.size
              ? { ...i, quantity: Math.max(1, action.quantity) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      }
    case 'clear':
      return { items: [] }
    default:
      return state
  }
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (item: CartItem) => void
  removeItem: (slug: string, size: string) => void
  setQuantity: (slug: string, size: string, quantity: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] })
  const hydrated = useRef(false)
  const skipPersist = useRef(true)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[]
        if (Array.isArray(parsed)) dispatch({ type: 'hydrate', items: parsed })
      }
    } catch {
      // ignore malformed storage
    } finally {
      hydrated.current = true
    }
  }, [])

  useEffect(() => {
    if (!hydrated.current || skipPersist.current) {
      skipPersist.current = false
      return
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      // ignore quota errors
    }
  }, [state.items])

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = state.items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0,
    )
    return {
      items: state.items,
      count,
      subtotal,
      addItem: (item) => dispatch({ type: 'add', item }),
      removeItem: (slug, size) => dispatch({ type: 'remove', slug, size }),
      setQuantity: (slug, size, quantity) =>
        dispatch({ type: 'setQuantity', slug, size, quantity }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [state.items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
