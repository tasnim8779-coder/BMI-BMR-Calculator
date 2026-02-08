import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { getUserCalculations, getCalculationStats } from '../services/calculationService'
import { Link } from 'react-router-dom'

const DashboardPage = () => {
  const { user } = useAuth()
  const [calculations, setCalculations] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setLoading(true)
    
    // Load recent calculations
    const { data: calcs } = await getUserCalculations(5)
    if (calcs) setCalculations(calcs)
    
    // Load stats
    const { data: statsData } = await getCalculationStats()
    if (statsData) setStats(statsData)
    
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="container-custom py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.email?.split('@')[0]}!
        </h1>
        <p className="text-gray-600">Track your health metrics and progress</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Calculations</h3>
          <p className="text-3xl font-bold text-primary-600">
            {stats?.totalCalculations || 0}
          </p>
        </div>

        {stats?.currentWeight && (
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Current Weight</h3>
            <p className="text-3xl font-bold text-gray-900">
              {stats.currentWeight} <span className="text-lg">kg</span>
            </p>
          </div>
        )}

        {stats?.weightChange && stats.weightChange !== 0 && (
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Weight Change</h3>
            <p className={`text-3xl font-bold ${
              stats.weightChange > 0 ? 'text-red-600' : 'text-green-600'
            }`}>
              {stats.weightChange > 0 ? '+' : ''}{stats.weightChange} <span className="text-lg">kg</span>
            </p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex gap-4">
          <Link 
            to="/calculator" 
            className="btn-primary"
          >
            New Calculation
          </Link>
          <Link 
            to="/profile" 
            className="btn-secondary"
          >
            View Profile
          </Link>
        </div>
      </div>

      {/* Recent Calculations */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Recent Calculations</h2>
        
        {calculations.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">No calculations yet</p>
            <Link 
              to="/calculator" 
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Create your first calculation →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Weight</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">BMI</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">BMR</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">TDEE</th>
                </tr>
              </thead>
              <tbody>
                {calculations.map((calc) => (
                  <tr key={calc.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      {new Date(calc.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">{calc.weight} kg</td>
                    <td className="py-3 px-4">{calc.bmi}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        calc.bmi_category === 'Normal weight' 
                          ? 'bg-green-100 text-green-800'
                          : calc.bmi_category === 'Overweight'
                          ? 'bg-yellow-100 text-yellow-800'
                          : calc.bmi_category === 'Underweight'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {calc.bmi_category}
                      </span>
                    </td>
                    <td className="py-3 px-4">{calc.bmr} cal</td>
                    <td className="py-3 px-4">{calc.tdee} cal</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
