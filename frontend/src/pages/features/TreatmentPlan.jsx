import React, { useState } from 'react'
import { useAiStore } from '../../store/ai.store.js'
import Spinner from '../../components/Spinner.jsx'

const TreatmentPlan = () => {
  const { loading, err, treatmentPlan, generateTreatmentPlan, clearTreatmentPlan } = useAiStore()
  const [symptoms, setSymptoms] = useState('')
  const [diagnosis, setDiagnosis] = useState('')
  const [userHistory, setUserHistory] = useState('')

  const handleGeneratePlan = async () => {
    if (!symptoms.trim() || !diagnosis.trim()) {
      alert('Please provide both symptoms and diagnosis')
      return
    }

    try {
      await generateTreatmentPlan(symptoms, diagnosis, userHistory)
    } catch (error) {
      console.error('Error generating treatment plan:', error)
    }
  }

  const handleClear = () => {
    clearTreatmentPlan()
    setSymptoms('')
    setDiagnosis('')
    setUserHistory('')
  }

  return (
    <div className="min-h-[calc(100vh-7rem)] bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-full text-lg font-bold mb-4">
            🧠 AI Treatment Planner
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Personalized <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Treatment Plans</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get AI-generated comprehensive recovery roadmaps with medication schedules, diet plans, 
            exercise routines, and daily reminders tailored to your condition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center text-white mr-3">
                📝
              </span>
              Patient Information
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Symptoms *
                </label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe your symptoms in detail (e.g., chest pain, shortness of breath, fatigue for 3 days)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors resize-none"
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Diagnosis *
                </label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Medical diagnosis or condition (e.g., Hypertension, Type 2 Diabetes, Common Cold)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Medical History (Optional)
                </label>
                <textarea
                  value={userHistory}
                  onChange={(e) => setUserHistory(e.target.value)}
                  placeholder="Previous medical conditions, allergies, current medications, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors resize-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleGeneratePlan}
                  disabled={loading || !symptoms.trim() || !diagnosis.trim()}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <Spinner size={20} className="mr-2" />
                      Generating Plan...
                    </div>
                  ) : (
                    'Generate Treatment Plan'
                  )}
                </button>

                {treatmentPlan && (
                  <button
                    onClick={handleClear}
                    className="px-6 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-emerald-500 hover:text-emerald-600 transition-all duration-300"
                  >
                    Clear
                  </button>
                )}
              </div>

              {err && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                  {err}
                </div>
              )}
            </div>
          </div>

          {/* Treatment Plan Display */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white mr-3">
                🎯
              </span>
              Your Treatment Plan
            </h2>

            {!treatmentPlan && !loading && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-r from-emerald-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🏥</span>
                </div>
                <p className="text-gray-500 text-lg">
                  Enter your symptoms and diagnosis to generate a personalized treatment plan
                </p>
              </div>
            )}

            {loading && (
              <div className="text-center py-12">
                <Spinner size={40} className="mx-auto mb-4" />
                <p className="text-gray-600">AI is analyzing your condition and creating a comprehensive treatment plan...</p>
              </div>
            )}

            {treatmentPlan && (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-6 border border-emerald-200">
                  <div className="prose prose-sm max-w-none">
                    <div 
                      className="whitespace-pre-wrap text-gray-800 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: treatmentPlan
                          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-bold">$1</strong>')
                          .replace(/\n/g, '<br/>')
                          .replace(/•/g, '•')
                      }}
                    />
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <div className="flex items-start">
                    <span className="text-yellow-600 mr-2">⚠️</span>
                    <div className="text-sm text-yellow-800">
                      <strong>Important:</strong> This AI-generated treatment plan is for informational purposes only. 
                      Always consult with qualified healthcare professionals before starting any treatment regimen.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: '💊',
              title: 'Medication Schedule',
              desc: 'Detailed timing and dosage for all prescribed medications'
            },
            {
              icon: '🥗',
              title: 'Diet & Nutrition',
              desc: 'Personalized meal plans and dietary recommendations'
            },
            {
              icon: '🏃‍♂️',
              title: 'Exercise Plan',
              desc: 'Safe physical activities tailored to your recovery'
            }
          ].map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TreatmentPlan
