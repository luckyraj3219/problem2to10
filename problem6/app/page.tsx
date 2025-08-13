'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

interface Product {
  id: number
  title: string
  description: string
  price: number
  thumbnail: string
  brand: string
  category: string
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [offset, setOffset] = useState(0)
  const [total, setTotal] = useState(0)
  const observer = useRef<IntersectionObserver>()
  const loadingRef = useRef<HTMLDivElement>(null)

  const fetchProducts = useCallback(async () => {
    if (loading || !hasMore) return
    
    setLoading(true)
    try {
      const response = await fetch(`https://dummyjson.com/products?limit=10&skip=${offset}`)
      const data = await response.json()
      
      if (offset === 0) {
        setProducts(data.products)
      } else {
        setProducts(prev => [...prev, ...data.products])
      }
      
      setTotal(data.total)
      setHasMore(offset + 10 < data.total)
      setOffset(prev => prev + 10)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }, [loading, hasMore, offset])

  useEffect(() => {
    fetchProducts()
  }, [])

  useEffect(() => {
    const currentObserver = observer.current
    const currentLoadingRef = loadingRef.current

    if (currentLoadingRef) {
      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore && !loading) {
            fetchProducts()
          }
        },
        { threshold: 0.1 }
      )

      if (currentLoadingRef) {
        observer.current.observe(currentLoadingRef)
      }
    }

    return () => {
      if (currentObserver) {
        currentObserver.disconnect()
      }
    }
  }, [fetchProducts, hasMore, loading])

  const resetList = () => {
    setProducts([])
    setOffset(0)
    setHasMore(true)
    setTotal(0)
    fetchProducts()
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Infinite Scroll Products
          </h1>
          <p className="text-gray-600 mb-4">
            Scroll down to load more products automatically
          </p>
          <button
            onClick={resetList}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Reset & Reload
          </button>
          <div className="mt-2 text-sm text-gray-500">
            Loaded: {products.length} of {total} products
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src={product.thumbnail} 
                alt={product.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {product.brand}
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">{product.title}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">{product.description}</p>
                <p className="text-xl font-bold text-green-600">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
        
        {loading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading more products...</p>
          </div>
        )}
        
        {!hasMore && products.length > 0 && (
          <div className="text-center py-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
              <h3 className="text-green-800 font-semibold">🎉 All Products Loaded!</h3>
              <p className="text-green-700 text-sm">
                You've reached the end of the product list. Click "Reset & Reload" to start over.
              </p>
            </div>
          </div>
        )}
        
        <div ref={loadingRef} className="h-4" />
      </div>
    </div>
  )
}
