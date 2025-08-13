'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'

export default function Home() {
  const { data: session } = useSession()

  return (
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
              <Link href="/admin" className="text-gray-600 hover:text-gray-800">
                Admin
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              {session ? (
                <>
                  <span className="text-gray-700">
                    Welcome, {session.user?.name} ({session.user?.role})
                  </span>
                  <button
                    onClick={() => signOut()}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/auth/signin"
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            Welcome to Role-Based Access Control Demo
          </h1>
          
          {session ? (
            <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold mb-4">Authentication Status</h2>
              <div className="text-left space-y-2">
                <p><strong>Name:</strong> {session.user?.name}</p>
                <p><strong>Email:</strong> {session.user?.email}</p>
                <p><strong>Role:</strong> {session.user?.role}</p>
              </div>
              
              <div className="mt-6 space-y-3">
                <h3 className="text-lg font-semibold">Available Pages:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link
                    href="/dashboard"
                    className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100"
                  >
                    <h4 className="font-semibold text-blue-800">Dashboard</h4>
                    <p className="text-sm text-blue-600">Access: user, admin</p>
                  </Link>
                  
                  <Link
                    href="/admin"
                    className="p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100"
                  >
                    <h4 className="font-semibold text-green-800">Admin Panel</h4>
                    <p className="text-sm text-green-600">Access: admin only</p>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 max-w-md mx-auto">
              <h2 className="text-2xl font-semibold mb-4">Sign In Required</h2>
              <p className="text-gray-600 mb-6">
                Please sign in to access the protected pages and see role-based access control in action.
              </p>
              <Link
                href="/auth/signin"
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-lg"
              >
                Sign In
              </Link>
              
              <div className="mt-6 text-sm text-gray-500">
                <p><strong>Test Accounts:</strong></p>
                <p>admin@example.com / password123 (Admin)</p>
                <p>user@example.com / password123 (User)</p>
                <p>guest@example.com / password123 (Guest)</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
