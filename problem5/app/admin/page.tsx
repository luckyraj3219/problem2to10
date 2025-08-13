import ProtectedRoute from '../components/ProtectedRoute'
import Link from 'next/link'

export default function Admin() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-md">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8">
                <Link href="/" className="text-xl font-bold text-gray-800">
                  RBAC Demo
                </Link>
                <Link href="/dashboard" className="text-gray-600 hover:text-gray-800">
                  Dashboard
                </Link>
                <Link href="/admin" className="text-green-600 font-semibold">
                  Admin
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-6">
              Admin Panel
            </h1>
            
            <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold mb-4">Welcome to Admin Panel</h2>
              <p className="text-gray-600 mb-6">
                This page is accessible only to users with 'admin' role.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-red-800 mb-2">Admin Only</h3>
                  <ul className="text-red-700 text-sm space-y-1">
                    <li>• System configuration</li>
                    <li>• User management</li>
                    <li>• Security settings</li>
                    <li>• Analytics & reports</li>
                  </ul>
                </div>
                
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-purple-800 mb-2">Privileged Actions</h3>
                  <ul className="text-purple-700 text-sm space-y-1">
                    <li>• Delete users</li>
                    <li>• Modify permissions</li>
                    <li>• Access logs</li>
                    <li>• System maintenance</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Security Notice</h3>
                <p className="text-yellow-700 text-sm">
                  This area contains sensitive administrative functions. Only authorized administrators should access this page.
                </p>
              </div>
              
              <div className="flex space-x-4 justify-center">
                <Link
                  href="/"
                  className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Back to Home
                </Link>
                
                <Link
                  href="/dashboard"
                  className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  Go to Dashboard
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
