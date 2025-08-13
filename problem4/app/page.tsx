'use client'

import { useState } from 'react'

export default function Home() {
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [requestCount, setRequestCount] = useState(0)

  const testAPI = async (method: 'GET' | 'POST') => {
    setLoading(true)
    setRequestCount(prev => prev + 1)
    
    try {
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
      }
      
      if (method === 'POST') {
        options.body = JSON.stringify({ 
          test: 'data', 
          timestamp: new Date().toISOString(),
          requestNumber: requestCount + 1
        })
      }
      
      const res = await fetch('/api/test', options)
      const data = await res.json()
      
      if (res.status === 429) {
        setResponse(`❌ Rate Limited: ${data.message}`)
      } else {
        setResponse(`✅ Success: ${JSON.stringify(data, null, 2)}`)
      }
    } catch (error) {
      setResponse(`❌ Error: ${error}`)
    } finally {
      setLoading(false)
    }
  }

  const resetCounter = () => {
    setRequestCount(0)
    setResponse('')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Rate Limiting Demo</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">API Testing</h2>
          <p className="text-gray-600 mb-4">
            This API is rate limited to 10 requests per minute per IP address.
          </p>
          
          <div className="flex space-x-4 mb-4">
            <button
              onClick={() => testAPI('GET')}
              disabled={loading}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300"
            >
              Test GET
            </button>
            
            <button
              onClick={() => testAPI('POST')}
              disabled={loading}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-300"
            >
              Test POST
            </button>
            
            <button
              onClick={resetCounter}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Reset Counter
            </button>
          </div>
          
          <div className="text-sm text-gray-600">
            Requests made: {requestCount}
          </div>
        </div>
        
        {loading && (
          <div className="text-center mb-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
            <p>Making request...</p>
          </div>
        )}
        
        {response && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2">Response:</h3>
            <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
              {response}
            </pre>
          </div>
        )}
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <h3 className="font-semibold text-blue-800 mb-2">How it works:</h3>
          <ul className="text-blue-700 text-sm space-y-1">
            <li>• Each IP address is limited to 10 requests per minute</li>
            <li>• When limit is exceeded, you get a 429 status code</li>
            <li>• The counter resets after 1 minute</li>
            <li>• Both GET and POST requests count towards the limit</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
