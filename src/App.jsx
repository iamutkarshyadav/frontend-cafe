import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import MobileHomePage from './pages/MobileHomePage'
import MenuPage from './pages/MenuPage'
import MenuItemPage from './pages/MenuItemPage'
import CartPage from './pages/CartPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import FloatingCartButton from './components/FloatingCartButton'
import ProtectedRoute from './components/ProtectedRoute'

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || ''

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/menu" element={<>
          <MenuPage />
          <FloatingCartButton />
        </>} />
        <Route path="/menu/:id" element={<>
          <MenuItemPage />
          <FloatingCartButton />
        </>} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order/confirmation/:id" element={<OrderConfirmationPage />} />

        {/* Redirect admin paths to the standalone admin app */}
        <Route path="/admin/*" element={
          <div style={{padding:24}}>
            <h2>Admin</h2>
            <p>This site's admin is hosted separately. <a href={ADMIN_URL || '/'}>Open Admin Panel</a></p>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  )
}
