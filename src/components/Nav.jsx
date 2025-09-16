import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Nav(){
  const { state } = useCart()
  const totalCount = state.items.reduce((s,i)=>s+i.quantity,0)

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">FakeStore</Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="px-3 py-2 rounded hover:bg-gray-100">Products</Link>
          <Link to="/cart" className="px-3 py-2 rounded hover:bg-gray-100 relative">
            Cart
            <span className="ml-2 inline-block bg-blue-600 text-white rounded-full text-xs px-2">{totalCount}</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}