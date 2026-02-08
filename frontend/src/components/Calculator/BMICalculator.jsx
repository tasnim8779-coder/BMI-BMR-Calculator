import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { saveCalculation } from '../../services/calculationService';

const BMICalculator = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    gender: 'male',
    age: '',
    weight: '',
    height: '',
    activityLevel: 'moderate',
    unitSystem: 'metric',
    goalType: 'maintain',
    targetWeight: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const { data, error } = await saveCalculation({
        ...formData,
        age: parseInt(formData.age),
        weight: parseFloat(formData.weight),
        height: parseFloat(formData.height),
        targetWeight: formData.targetWeight ? parseFloat(formData.targetWeight) : null
      });

      if (error) {
        console.error('Error:', error);
        alert('Failed to calculate. Please try again.');
      } else {
        setResult(data);
      }
    } catch (err) {
      console.error('Calculation error:', err);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getBMIColor = (bmi) => {
    if (bmi < 18.5) return 'text-blue-600';
    if (bmi >= 18.5 && bmi < 25) return 'text-green-600';
    if (bmi >= 25 && bmi < 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getBMIBgColor = (bmi) => {
    if (bmi < 18.5) return 'bg-blue-50 border-blue-200';
    if (bmi >= 18.5 && bmi < 25) return 'bg-green-50 border-green-200';
    if (bmi >= 25 && bmi < 30) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          BMI & BMR Calculator
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Get accurate calculations of your Body Mass Index and Basal Metabolic Rate
        </p>
      </div>
      
      {!user && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 rounded-lg p-6 mb-8">
          <div className="flex items-start">
            <svg className="w-6 h-6 text-blue-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">💡 Pro Tip</h3>
              <p className="text-gray-700">
                Sign in to save your calculations and track your progress over time!
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Unit System */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Unit System</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, unitSystem: 'metric' }))}
                  className={`py-3 px-4 rounded-lg font-medium transition-all ${
                    formData.unitSystem === 'metric'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Metric (kg, cm)
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, unitSystem: 'imperial' }))}
                  className={`py-3 px-4 rounded-lg font-medium transition-all ${
                    formData.unitSystem === 'imperial'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Imperial (lbs, in)
                </button>
              </div>
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Gender</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, gender: 'male' }))}
                  className={`py-3 px-4 rounded-lg font-medium transition-all ${
                    formData.gender === 'male'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  👨 Male
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, gender: 'female' }))}
                  className={`py-3 px-4 rounded-lg font-medium transition-all ${
                    formData.gender === 'female'
                      ? 'bg-pink-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  👩 Female
                </button>
              </div>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Age (years)</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                required
                min="1"
                max="120"
                placeholder="Enter your age"
              />
            </div>

            {/* Weight */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Weight ({formData.unitSystem === 'metric' ? 'kg' : 'lbs'})
              </label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                required
                step="0.1"
                min="1"
                placeholder="Enter your weight"
              />
            </div>

            {/* Height */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Height ({formData.unitSystem === 'metric' ? 'cm' : 'inches'})
              </label>
              <input
                type="number"
                name="height"
                value={formData.height}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                required
                step="0.1"
                min="1"
                placeholder="Enter your height"
              />
            </div>

            {/* Activity Level */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Activity Level</label>
              <select
                name="activityLevel"
                value={formData.activityLevel}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                required
              >
                <option value="sedentary">🪑 Sedentary (little or no exercise)</option>
                <option value="light">🚶 Light (exercise 1-3 days/week)</option>
                <option value="moderate">🏃 Moderate (exercise 3-5 days/week)</option>
                <option value="active">💪 Active (exercise 6-7 days/week)</option>
                <option value="very_active">🔥 Very Active (intense exercise daily)</option>
              </select>
            </div>

            {/* Goal Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your Goal</label>
              <select
                name="goalType"
                value={formData.goalType}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="lose">📉 Lose Weight</option>
                <option value="maintain">⚖️ Maintain Weight</option>
                <option value="gain">📈 Gain Weight</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all hover:scale-105 shadow-lg"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Calculating...
                </span>
              ) : (
                '🎯 Calculate My Results'
              )}
            </button>
          </form>
        </div>

        {/* Results Display */}
        <div className="space-y-6">
          {result ? (
            <div className="space-y-6 animate-fadeIn">
              {/* BMI Result - Prominent Display */}
              <div className={`rounded-2xl border-2 p-8 ${getBMIBgColor(result.bmi)} transition-all duration-300`}>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Body Mass Index (BMI)</h3>
                  <div className={`text-6xl font-bold ${getBMIColor(result.bmi)} mb-2`}>
                    {result.bmi}
                  </div>
                  <p className={`text-xl font-semibold ${getBMIColor(result.bmi)}`}>
                    {result.bmi_category}
                  </p>
                  <div className="mt-6 pt-6 border-t border-gray-300">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Underweight</span>
                      <span>Normal</span>
                      <span>Overweight</span>
                      <span>Obese</span>
                    </div>
                    <div className="w-full h-3 bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 to-red-400 rounded-full relative">
                      <div 
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-gray-800 rounded-full shadow-lg"
                        style={{ 
                          left: `${Math.min(Math.max((result.bmi - 10) / 30 * 100, 0), 100)}%`,
                          transform: 'translate(-50%, -50%)'
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>18.5</span>
                      <span>25</span>
                      <span>30</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* BMR & TDEE Results */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-3 mx-auto">
                    <span className="text-2xl">🔥</span>
                  </div>
                  <p className="text-sm text-gray-600 text-center mb-1">Basal Metabolic Rate</p>
                  <p className="text-3xl font-bold text-gray-900 text-center">{result.bmr}</p>
                  <p className="text-xs text-gray-500 text-center mt-1">calories/day at rest</p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-3 mx-auto">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <p className="text-sm text-gray-600 text-center mb-1">Total Daily Energy</p>
                  <p className="text-3xl font-bold text-gray-900 text-center">{result.tdee}</p>
                  <p className="text-xs text-gray-500 text-center mt-1">calories/day total</p>
                </div>
              </div>

              {/* Calorie Goal */}
              {result.calories_goal && (
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl shadow-lg p-6 border border-purple-200">
                  <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3 mx-auto">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <p className="text-sm text-gray-600 text-center mb-1">Your Daily Calorie Goal</p>
                  <p className="text-4xl font-bold text-purple-600 text-center">{result.calories_goal}</p>
                  <p className="text-xs text-gray-600 text-center mt-2">
                    {formData.goalType === 'lose' && 'To lose weight safely (0.5 kg/week)'}
                    {formData.goalType === 'maintain' && 'To maintain your current weight'}
                    {formData.goalType === 'gain' && 'To gain weight safely (0.5 kg/week)'}
                  </p>
                </div>
              )}

              {user && (
                <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm font-medium text-green-800">
                      ✓ Calculation saved to your history
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 text-center border border-blue-100">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Ready to Calculate?</h3>
              <p className="text-gray-600">
                Fill in your details on the left and click Calculate to see your BMI and BMR results!
              </p>
            </div>
          )}

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2 text-sm">What is BMI?</h4>
              <p className="text-xs text-gray-600">
                Body Mass Index measures your body fat based on height and weight.
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2 text-sm">What is BMR?</h4>
              <p className="text-xs text-gray-600">
                Basal Metabolic Rate is calories your body needs at complete rest.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;
