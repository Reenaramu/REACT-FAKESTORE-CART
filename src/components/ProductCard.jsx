import React from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({product}){
  const { state, dispatch } = useCart()
  const inCart = state.items.find(i=>i.id===product.id)

  function handleAdd(){
    dispatch({type: 'ADD_ITEM', payload: { id: product.id, title: product.title, price: product.price, image: product.image }})
  }
  function handleRemove(){
    dispatch({type: 'REMOVE_ITEM', payload: { id: product.id }})
  }

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <div className="flex-1 flex items-center justify-center mb-4">
        <img src={product.image} alt={product.title} className="max-h-40 object-contain" />
      </div>
      <h3 className="font-semibold text-sm mb-1">{product.title}</h3>
      <p className="text-xs text-gray-600 line-clamp-3 mb-2">{product.description}</p>
      <div className="mt-auto flex items-center justify-between">
        <div>
          <div className="text-lg font-bold">₹{product.price.toFixed(2)}</div>
        </div>
        {inCart ? (
          <button onClick={handleRemove} className="px-3 py-1 bg-red-500 text-white rounded">Remove from Cart</button>
        ) : (
          <button onClick={handleAdd} className="px-3 py-1 bg-blue-600 text-white rounded">Add to Cart</button>
        )}
      </div>
    </div>
  )
}