import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Product from '../pages/Product'
import NotFoundPage from '../pages/NotFoundPage'
import ProductDetail from '../pages/ProductDetail'
import Signup from '../pages/Signup'
import Checkout from '../pages/Checkout'
function Navigation() {
  return (
    <BrowserRouter >
      <Routes >
        <Route path='*' element={<NotFoundPage />} />
        <Route path='/' element={<Home />} />
        <Route path='/Product' element={<Product />} />
        <Route path='/Product/:title' element={<ProductDetail />} />
        <Route path='/about' element={<About />} />
        <Route path='/Signup' element={<Signup />} />
          <Route path='/Checkout' element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Navigation
