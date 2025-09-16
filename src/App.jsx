import React from 'react'
import { Routes, Route } from 'react-router-dom'
import ProductsPage from './pages/ProductsPage'
import CartPage from './pages/CartPage'
import Nav from './components/Nav'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<ProductsPage/>} />
          <Route path="/cart" element={<CartPage/>} />
        </Routes>
      </main>
    </div>
  )
}