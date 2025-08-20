import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, Upload, Settings, User, LogOut, Palette } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'

export function AppShell({ children, variant = 'default' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (variant === 'default') {
    return (
      <div className="min-h-screen">
        <header className="bg-surface shadow-sm border-b">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center space-x-2">
                <Palette className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold text-primary">CanvasFlow</span>
              </Link>
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <Link to="/dashboard" className="btn-primary">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="btn-secondary">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <button className="btn-secondary">Login</button>
                  <button className="btn-primary">Sign Up</button>
                </div>
              )}
            </div>
          </div>
        </header>
        
        <main>{children}</main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-surface shadow-card">
        <div className="p-6">
          <Link to="/" className="flex items-center space-x-2 mb-8">
            <Palette className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">CanvasFlow</span>
          </Link>
          
          <nav className="space-y-2">
            <Link
              to="/dashboard"
              className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                location.pathname === '/dashboard'
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Home className="h-5 w-5" />
              <span>Dashboard</span>
            </Link>
            
            <button className="flex items-center space-x-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-100 w-full text-left">
              <Upload className="h-5 w-5" />
              <span>Upload</span>
            </button>
            
            <button className="flex items-center space-x-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-100 w-full text-left">
              <Settings className="h-5 w-5" />
              <span>Settings</span>
            </button>
          </nav>
        </div>
        
        <div className="absolute bottom-0 w-64 p-6 border-t">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{user?.email}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.subscriptionTier} Plan</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>
      
      <main className="flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  )
}