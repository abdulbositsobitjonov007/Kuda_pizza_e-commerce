import React, { Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import CartPage from './pages/cart/CartPage'
import { PageLoader } from './components/Loader'
const Home = React.lazy(() => import('./pages/home/Home'))
const MenuPage = React.lazy(() => import('./pages/menu/MenuPage'))

function App() {
  return (
    <BrowserRouter>
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/cart" element={<CartPage />} />
        </Route>
      </Routes>
    </Suspense>
    </BrowserRouter>
  )
}

export default App