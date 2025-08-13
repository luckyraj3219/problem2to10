'use client'

import { useState } from 'react'
import { useToast } from './components/ToastProvider'

export default function Home() {
  const { showToast } = useToast()
  const [customMessage, setCustomMessage] = useState('')
  const [customDuration, setCustomDuration] = useState(3000)

  const handleShowToast = (type: 'success' | 'error' | 'info') => {
    const messages = {
      success: 'Operation completed successfully!',
      error: 'Something went wrong. Please try again.',
      info: 'Here is some information for you.'
    }
    showToast(type, messages[type])
  }

  const handleCustomToast = () => {
    if (customMessage.trim()) {
      showToast('info', customMessage, customDuration)
      setCustomMessage('')
    }
  }

  const handleSimulateProcess = async () => {
    showToast('info', 'Starting process...', 2000)
    
    setTimeout(() => {
      showToast('success', 'Process completed successfully!')
    }, 2500)
  }

  const handleSimulateError = async () => {
    showToast('info', 'Attempting operation...', 1500)
    
    setTimeout(() => {
      showToast('error', 'Operation failed. Please check your input.')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Toast Notification System
          </h1>
          <p className="text-gray-600 text-lg">
            A custom toast notification system built with React and Next.js
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Quick Toast Examples</h2>
            <div className="space-y-4">
              <button
                onClick={() => handleShowToast('success')}
                className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Show Success Toast
              </button>
              
              <button
                onClick={() => handleShowToast('error')}
                className="w-full px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Show Error Toast
              </button>
              
              <button
                onClick={() => handleShowToast('info')}
                className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Show Info Toast
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Custom Toast</h2>
            <div className="space-y-4">
              <input
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Enter custom message..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration (ms)
                </label>
                <input
                  type="number"
                  value={customDuration}
                  onChange={(e) => setCustomDuration(Number(e.target.value))}
                  min="1000"
                  max="10000"
                  step="500"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <button
                onClick={handleCustomToast}
                disabled={!customMessage.trim()}
                className="w-full px-4 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Show Custom Toast
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Simulated Processes</h2>
            <div className="space-y-4">
              <button
                onClick={handleSimulateProcess}
                className="w-full px-4 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
              >
                Simulate Success Process
              </button>
              
              <button
                onClick={handleSimulateError}
                className="w-full px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                Simulate Error Process
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Features</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Auto-dismiss after 3 seconds
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Manual dismiss with close button
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Three toast types: success, error, info
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Smooth slide-in/out animations
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Customizable duration
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Multiple toasts can stack
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto">
            <h3 className="font-semibold text-blue-800 mb-2">How to Use</h3>
            <p className="text-blue-700 text-sm">
              Click any of the buttons above to see different types of toast notifications. 
              Toasts will appear in the top-right corner and automatically disappear after the specified duration.
              You can also manually dismiss them using the close button.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
