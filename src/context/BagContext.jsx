import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { findProduct } from '../data/products.js'
import { salePrice } from '../lib/price.js'

const BagContext = createContext(null)
const STORAGE_KEY = 'zauq-e-nihal-bag-2'

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved.filter((item) => findProduct(item.id) && item.quantity > 0) : []
  } catch {
    return []
  }
}

export function BagProvider({ children }) {
  const [items, setItems] = useState(loadBag)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Private browsing can block storage. The bag still works until the tab closes.
    }
  }, [items])

  const value = useMemo(() => {
    const lines = items.map((item) => {
      const product = findProduct(item.id)
      return { ...item, product, lineTotal: salePrice(product) * item.quantity }
    })
    return {
      lines,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.lineTotal, 0),
      isOpen,
      openBag: () => setIsOpen(true),
      closeBag: () => setIsOpen(false),
      addToBag({ id, colour = '', size = '', quantity = 1 }) {
        const key = [id, colour, size].join('|')
        setItems((current) =>
          current.some((item) => item.key === key)
            ? current.map((item) => (item.key === key ? { ...item, quantity: item.quantity + quantity } : item))
            : [...current, { key, id, colour, size, quantity }],
        )
        setIsOpen(true)
      },
      setQuantity(key, quantity) {
        setItems((current) =>
          quantity < 1
            ? current.filter((item) => item.key !== key)
            : current.map((item) => (item.key === key ? { ...item, quantity } : item)),
        )
      },
    }
  }, [items, isOpen])

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export const useBag = () => useContext(BagContext)
