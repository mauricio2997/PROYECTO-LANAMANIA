import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../data/products'

interface CartItem extends Product {
  cantidad: number
}

interface CartStore {
  items: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (id: number) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addToCart: (product) =>
        set((state) => {
          const existingProduct = state.items.find(
            (item) => item.id === product.id
          )

          if (existingProduct) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, cantidad: item.cantidad + 1 }
                  : item
              )
            }
          }

          return {
            items: [
              ...state.items,
              {
                ...product,
                cantidad: 1
              }
            ]
          }
        }),

      removeFromCart: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id)
        }))
    }),
    {
      name: 'carrito-lanamania'
    }
  )
)