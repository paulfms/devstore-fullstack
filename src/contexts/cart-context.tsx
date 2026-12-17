'use client'

import { ReactNode, createContext, useContext, useState } from 'react'
import type { Product, ProductSize } from '@/data/types/product'

interface CartItem {
  product: Product
  size: ProductSize
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product, size: ProductSize) => void
  removeFromCart: (productId: number, size: ProductSize) => void
}

const CartContext = createContext({} as CartContextType)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  function addToCart(product: Product, size: ProductSize) {
    setItems(current => {
      const existing = current.find(item => item.product.id === product.id && item.size === size)
      if (!existing) return [...current, { product, size, quantity: 1 }]
      return current.map(item => item === existing ? { ...item, quantity: item.quantity + 1 } : item)
    })
  }

  function removeFromCart(productId: number, size: ProductSize) {
    setItems(current => current.filter(item => item.product.id !== productId || item.size !== size))
  }

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
