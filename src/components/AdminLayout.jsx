import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const logout = useAuthStore((s) => s.clearToken)
  const navigate = useNavigate()

  const onLogout = () => { logout(); navigate('/admin/login') }
  const navLink = (to, label) => (
    <NavLink to={to} className={({isActive})=>`block px-3 py-2 rounded hover:bg-gray-100 ${isActive?'bg-gray-100 font-medium':''}`} onClick={()=>setOpen(false)}>{label}</NavLink>
  )

  return (
    <div className="min-h-screen grid md:grid-cols-[240px_1fr]">
      <aside className={`border-r bg-white p-4 ${open? 'block':'hidden'} md:block`}>
        <div className="flex items-center justify-between mb-4">
          <Link to="/admin" className="text-lg font-semibold">Café Admin</Link>
          <button className="md:hidden px-2 py-1 border rounded" onClick={()=>setOpen(false)} aria-label="Close menu">✕</button>
        </div>
        <nav className="space-y-1">
          {navLink('/admin','Overview')}
          {navLink('/admin/menu','Menu')}
          {navLink('/admin/categories','Categories')}
          {navLink('/admin/orders','Orders')}
          {navLink('/admin/analytics','Analytics')}
          <button onClick={onLogout} className="mt-2 w-full text-left px-3 py-2 rounded border hover:bg-gray-50">Logout</button>
        </nav>
      </aside>
      <div className="flex flex-col min-h-screen">
        <header className="md:hidden sticky top-0 bg-white border-b p-3 flex items-center justify-between">
          <button className="px-3 py-2 border rounded" onClick={()=>setOpen(true)} aria-label="Open menu">☰</button>
          <Link to="/" className="text-base font-medium">Café</Link>
          <span />
        </header>
        <main className="p-4"> <Outlet /> </main>
      </div>
    </div>
  )
}
