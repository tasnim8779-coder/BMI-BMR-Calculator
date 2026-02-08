import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { getUserProfile, updateUserProfile, getAccountStats } from '../services/userService'

const ProfilePage = () => {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  
  const [formData, setFormData] = useState({
    full_name: ''
  })

  useEffect(() => {
    loadProfileData()
  }, [])

  const loadProfileData = async () => {
    setLoading(true)
    
    const { data: profileData } = await getUserProfile()
    if (profileData) {
      setProfile(profileData)
      setFormData({ full_name: profileData.full_name || '' })
    }
    
    const { data: statsData } = await getAccountStats()
    if (statsData) setStats(statsData)
    
    setLoading(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setUpdating(true)
    setMessage({ type: '', text: '' })

    const { error } = await updateUserProfile(formData)
    
    if (error) {
      setMessage({ type: 'error', text: 'Failed to update profile' })
    } else {
      setMessage({ type: 'success', text: 'Profile updated successfully!' })
      loadProfileData()
    }
    
    setUpdating(false)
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
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile Settings</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Profile Information */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
          
          {message.text && (
            <div className={`rounded-lg p-4 mb-4 ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-800' 
                : 'bg-red-50 text-red-800'
            }`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="input-field bg-gray-100 cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 mt-1">
                Email cannot be changed
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your full name"
              />
            </div>

            <button
              type="submit"
              disabled={updating}
              className="btn-primary w-full"
            >
              {updating ? 'Updating...' : 'Update Profile'}
            </button>
          </form>
        </div>

        {/* Account Statistics */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Account Statistics</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Member Since</span>
              <span className="font-medium">
                {stats?.memberSince 
                  ? new Date(stats.memberSince).toLocaleDateString()
                  : 'N/A'
                }
              </span>
            </div>

            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Total Calculations</span>
              <span className="font-medium text-primary-600">
                {stats?.totalCalculations || 0}
              </span>
            </div>

            {stats?.firstCalculationDate && (
              <div className="flex justify-between items-center py-3 border-b">
                <span className="text-gray-600">First Calculation</span>
                <span className="font-medium">
                  {new Date(stats.firstCalculationDate).toLocaleDateString()}
                </span>
              </div>
            )}

            {stats?.latestCalculation && (
              <>
                <div className="pt-4">
                  <h3 className="font-medium text-gray-900 mb-3">Latest Results</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 rounded p-3">
                      <p className="text-xs text-gray-600 mb-1">BMI</p>
                      <p className="text-xl font-bold text-gray-900">
                        {stats.latestCalculation.bmi}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded p-3">
                      <p className="text-xs text-gray-600 mb-1">BMR</p>
                      <p className="text-xl font-bold text-gray-900">
                        {stats.latestCalculation.bmr}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card mt-8 border border-red-200">
        <h2 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h2>
        <p className="text-gray-600 mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
              // Handle account deletion
              alert('Account deletion would be handled here')
            }
          }}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Delete Account
        </button>
      </div>
    </div>
  )
}

export default ProfilePage
