'use client'

import { useState, useEffect, useRef } from 'react'

interface SearchResult {
  key: string
  title: string
  author_name?: string[]
  first_publish_year?: number
}

export default function Home() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (query.trim()) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      
      timeoutRef.current = setTimeout(() => {
        searchBooks()
      }, 1000)
    } else {
      setResults([])
      setShowDropdown(false)
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [query])

  const searchBooks = async () => {
    if (!query.trim()) return
    
    setLoading(true)
    try {
      const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`)
      const data = await response.json()
      setResults(data.docs.slice(0, 10))
      setShowDropdown(true)
    } catch (error) {
      console.error('Error searching books:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }

  const handleResultClick = (result: SearchResult) => {
    setQuery(result.title)
    setShowDropdown(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Book Search</h1>
        
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Search for books..."
            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          
          {loading && (
            <div className="absolute right-3 top-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            </div>
          )}
          
          {showDropdown && results.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-96 overflow-y-auto z-10">
              {results.map((result) => (
                <div
                  key={result.key}
                  onClick={() => handleResultClick(result)}
                  className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0"
                >
                  <div className="font-semibold">{result.title}</div>
                  {result.author_name && (
                    <div className="text-sm text-gray-600">
                      by {result.author_name.join(', ')}
                    </div>
                  )}
                  {result.first_publish_year && (
                    <div className="text-sm text-gray-500">
                      Published: {result.first_publish_year}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        
        {query && !loading && results.length === 0 && showDropdown && (
          <div className="mt-4 text-center text-gray-500">
            No results found for "{query}"
          </div>
        )}
      </div>
    </div>
  )
}
