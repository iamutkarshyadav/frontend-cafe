import { Link, useLocation } from 'react-router-dom'
import { useCartStore } from '../store/useCartStore'

export default function FloatingCartButton() {
  const count = useCartStore((s) => s.count())
  const { pathname } = useLocation()
  if (pathname.startsWith('/admin') || pathname === '/cart') return null
  if (count === 0) return null
  return (
    <Link to="/cart" aria-label="Open cart" className="fixed bottom-4 right-4 z-50">
      <div className="rounded-full bg-blue-600 text-white px-4 py-3 shadow-lg text-sm font-medium">
        Cart • {count}
      </div>
    </Link>
  )
}
