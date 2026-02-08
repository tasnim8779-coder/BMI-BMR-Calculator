import { Outlet, Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const Layout = () => {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-primary-600">
              BMI & BMR Calculator
            </Link>
            
            <div className="flex items-center gap-6">
              <Link 
                to="/calculator" 
                className="text-gray-700 hover:text-primary-600 transition-colors"
              >
                Calculator
              </Link>
              
              {user ? (
                <>
                  <Link 
                    to="/dashboard" 
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/profile" 
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link 
                  to="/login" 
                  className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-20">
        <div className="container-custom py-8">
          <div className="text-center">
            <p className="text-gray-400">
              © {new Date().getFullYear()} BMI & BMR Calculator. All rights reserved.
            </p>
            <p className="text-gray-500 mt-2 text-sm">
              Track your health metrics with our easy-to-use calculator
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
