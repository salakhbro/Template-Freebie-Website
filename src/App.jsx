import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Product from './pages/Product/Product.jsx'
import Category from './pages/Category/Category.jsx'
import Cart from './pages/Cart/Cart.jsx'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import './App.css'

function App() {
  return (
    <div className='app-container'>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path='/category' element={<Category />} />
          <Route path='/cart' element={<Cart />} />
        </Routes>
      </main>


      <Footer />
    </div>
  )
}

export default App