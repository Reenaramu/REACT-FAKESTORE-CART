import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

export default function ProductsPage(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    let mounted = true
    setLoading(true)
    fetch('https://fakestoreapi.com/products')
      .then(res=>{
        if(!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then(data=>{ if(mounted){ setProducts(data); setLoading(false)} })
      .catch(err=>{ if(mounted){ setError(err.message); setLoading(false) } })
    return ()=> mounted=false
  },[])

  if(loading) return <div className="text-center py-10">Loading products...</div>
  if(error) return <div className="text-center text-red-500 py-10">Error: {error}</div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map(p=> <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}