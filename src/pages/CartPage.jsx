import React from 'react'
import { useCart } from '../context/CartContext'

export default function CartPage(){
  const { state, dispatch } = useCart()

  const subtotal = state.items.reduce((s,i)=> s + i.price * i.quantity, 0)
  const discount = subtotal * 0.10
  const total = subtotal - discount

  if(state.items.length===0) return <div className="text-center py-10">Your cart is empty.</div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="space-y-4">
        {state.items.map(item=> (
          <div key={item.id} className="bg-white p-4 rounded shadow flex gap-4 items-center">
            <img src={item.image} alt={item.title} className="w-24 h-24 object-contain" />
            <div className="flex-1">
              <div className="font-semibold">{item.title}</div>
              <div className="text-sm text-gray-600">Price: ₹{item.price.toFixed(2)}</div>
              <div className="mt-2 flex items-center gap-2">
                <button onClick={()=> dispatch({type:'DECREASE', payload:{id: item.id}})} className="px-2 py-1 rounded border">-</button>
                <div className="px-3">{item.quantity}</div>
                <button onClick={()=> dispatch({type:'INCREASE', payload:{id: item.id}})} className="px-2 py-1 rounded border">+</button>
                <button onClick={()=> dispatch({type:'REMOVE_ITEM', payload:{id: item.id}})} className="ml-4 px-3 py-1 bg-red-500 text-white rounded">Remove</button>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-white p-4 rounded shadow max-w-md ml-auto">
        <div className="flex justify-between mb-2"><div>Subtotal</div><div>₹{subtotal.toFixed(2)}</div></div>
        <div className="flex justify-between mb-2"><div>Discount (10%)</div><div>-₹{discount.toFixed(2)}</div></div>
        <div className="flex justify-between font-bold text-lg"><div>Total</div><div>₹{total.toFixed(2)}</div></div>
      </div>
    </div>
  )
}