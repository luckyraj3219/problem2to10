import ProtectedRoute from '../components/ProtectedRoute'
import Link from 'next/link'

export default function Dashboard() {
  return (
    <ProtectedRoute allowedRoles={['user', 'admin']}>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-md">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8">
                <Link href="/" className="text-xl font-bold text-gray-800">
                  RBAC Demo
                </Link>
                <Link href="/dashboard" className="text-blue-600 font-semibold">
                  Dashboard
                </Link>
                <Link href="/admin" className="text-gray-600 hover:text-gray-800">
                  Admin
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-6">
              User Dashboard
            </h1>
            
            <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold mb-4">Welcome to Dashboard</h2>
              <p className="text-gray-600 mb-6">
                This page is accessible to users with 'user' and 'admin' roles.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">User Features</h3>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• View dashboard</li>
                    <li>• Access user content</li>
                    <li>• Basic functionality</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Admin Features</h3>
                  <ul className="text-green-700 text-sm space-y-1">
                    <li>• All user features</li>
                    <li>• Access admin panel</li>
                    <li>• System management</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8">
                <Link
                  href="/"
                  className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
