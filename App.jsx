import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Cursor       from './components/Cursor'
import Ticker       from './components/Ticker'
import Navbar       from './components/Navbar'
import CartDrawer   from './components/CartDrawer'
import Home         from './pages/Home'
import Shop         from './pages/Shop'
import Checkout     from './pages/Checkout'
import OrderTracking from './pages/OrderTracking'
import Contact      from './pages/Contact'
import Admin        from './pages/Admin'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)
  return (
    <CartProvider>
      <BrowserRouter>
        <Cursor />
        <Ticker />
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/shop"           element={<Shop />} />
          <Route path="/checkout"       element={<Checkout />} />
          <Route path="/order/:orderId" element={<OrderTracking />} />
          <Route path="/contact"        element={<Contact />} />
          <Route path="/admin"          element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
