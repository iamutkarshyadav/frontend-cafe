import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [],
  add: (item) => {
    const items = get().items.slice()
    const idx = items.findIndex((i) => i.id === item.id)
    if (idx >= 0) {
      items[idx] = { ...items[idx], quantity: items[idx].quantity + 1 }
    } else {
      items.push({ ...item, quantity: 1 })
    }
    set({ items })
  },
  remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
  setQty: (id, qty) => {
    const q = Math.max(0, Number(qty) || 0)
    const items = get().items.map((i) => i.id === id ? { ...i, quantity: q } : i).filter(i => i.quantity > 0)
    set({ items })
  },
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),
  count: () => get().items.reduce((s, i) => s + i.quantity, 0)
}))
