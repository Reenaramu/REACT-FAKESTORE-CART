import React, { createContext, useReducer, useContext } from 'react'

const CartContext = createContext()

const initialState = {
  items: [] // {id, title, price, image, quantity}
}

function cartReducer(state, action){
  switch(action.type){
    case 'ADD_ITEM':{
      const existing = state.items.find(i=>i.id===action.payload.id)
      if(existing){
        return {
          ...state,
          items: state.items.map(i=> i.id===action.payload.id ? {...i, quantity: i.quantity + 1} : i)
        }
      }
      return { ...state, items: [...state.items, {...action.payload, quantity:1}] }
    }
    case 'REMOVE_ITEM':{
      return { ...state, items: state.items.filter(i=>i.id!==action.payload.id) }
    }
    case 'INCREASE':{
      return { ...state, items: state.items.map(i=> i.id===action.payload.id ? {...i, quantity: i.quantity + 1} : i) }
    }
    case 'DECREASE':{
      return { ...state, items: state.items.map(i=> i.id===action.payload.id ? {...i, quantity: Math.max(1, i.quantity - 1)} : i) }
    }
    default:
      return state
  }
}

export function CartProvider({children}){
  const [state, dispatch] = useReducer(cartReducer, initialState)
  const value = { state, dispatch }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(){
  const ctx = useContext(CartContext)
  if(!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}