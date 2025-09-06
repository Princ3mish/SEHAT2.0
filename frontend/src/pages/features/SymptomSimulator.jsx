import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaSearch, FaMicrophone, FaLanguage, FaRobot, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa'

const SymptomSimulator = () => {
  const [symptoms, setSymptoms] = useState('')
  const [language, setLanguage] = useState('en')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState(null)

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', flag: '🇧🇩' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'mr', name: 'Marathi', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' }
  ]

  const commonSymptoms = [
    'Fever', 'Headache', 'Cough', 'Fatigue', 'Nausea', 'Dizziness',
    'Chest Pain', 'Shortness of Breath', 'Abdominal Pain', 'Joint Pain'
  ]

  const handleAnalyze = async () => {
    if (!symptoms.trim()) return

    setIsAnalyzing(true)

    // Simulate AI analysis
    setTimeout(() => {
      const mockResults = {
        possibleConditions: [
          { name: 'Common Cold', probability: 75, severity: 'Low', color: 'green' },
          { name: 'Seasonal Allergies', probability: 60, severity: 'Low', color: 'yellow' },
          { name: 'Viral Infection', probability: 45, severity: 'Medium', color: 'orange' }
        ],
        recommendations: [
          'Rest and stay hydrated',
          'Monitor symptoms for 24-48 hours',
          'Consider over-the-counter medications if needed',
          'Seek medical attention if symptoms worsen'
        ],
        urgency: 'Low - Monitor symptoms'
      }
      setResults(mockResults)
      setIsAnalyzing(false)
    }, 2000)
  }

  const getSeverityColor = (severity) => {
    switch (severity.toLowerCase()) {
      case 'low': return 'text-green-600 bg-green-50 border-green-200'
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'high': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Symptom <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Simulator</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI-powered symptom analysis for rural health workers. Enter symptoms in multiple languages to get instant condition suggestions and referral guidance.
          </p>
        </motion.div>

        {/* Language Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`glass-button px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  language === lang.code
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
              >
                {lang.flag} {lang.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Symptom Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-8"
        >
          <div className="glass-card rounded-2xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <FaRobot className="text-3xl text-blue-600" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Describe Your Symptoms</h2>
                <p className="text-gray-600">Enter symptoms in your preferred language for AI analysis</p>
              </div>
            </div>

            <div className="space-y-4">
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="e.g., fever, headache, cough, fatigue..."
                className="w-full h-32 p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
              />

              <div className="flex flex-wrap gap-2">
                {commonSymptoms.map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => setSymptoms(prev => prev ? `${prev}, ${symptom}` : symptom)}
                    className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm hover:bg-blue-100 transition-colors"
                  >
                    + {symptom}
                  </button>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAnalyze}
                  disabled={!symptoms.trim() || isAnalyzing}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <FaSearch />
                      Analyze Symptoms
                    </>
                  )}
                </button>

                <button className="flex items-center gap-2 px-6 py-3 glass-button rounded-lg font-semibold">
                  <FaMicrophone />
                  Voice Input
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results */}
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Urgency Alert */}
            <div className="glass-card rounded-2xl p-6 border-l-4 border-green-500">
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-green-500 text-2xl" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Analysis Complete</h3>
                  <p className="text-gray-600">{results.urgency}</p>
                </div>
              </div>
            </div>

            {/* Possible Conditions */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Possible Conditions</h3>
              <div className="space-y-4">
                {results.possibleConditions.map((condition, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(condition.severity)}`}>
                        {condition.severity}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{condition.name}</h4>
                        <p className="text-sm text-gray-600">{condition.probability}% probability</p>
                      </div>
                    </div>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-1000 ${
                          condition.color === 'green' ? 'bg-green-500' :
                          condition.color === 'yellow' ? 'bg-yellow-500' : 'bg-orange-500'
                        }`}
                        style={{ width: `${condition.probability}%` }}
                      ></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommendations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.recommendations.map((rec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg"
                  >
                    <FaCheckCircle className="text-blue-500 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{rec}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Referral Guidance */}
            <div className="glass-card rounded-2xl p-8 border-l-4 border-blue-500">
              <div className="flex items-start gap-4">
                <FaExclamationTriangle className="text-blue-500 text-2xl mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Referral Guidance</h3>
                  <p className="text-gray-600 mb-4">
                    Based on the symptoms described, consider referring the patient to a healthcare facility for further evaluation.
                    This tool is for preliminary assessment only and should not replace professional medical diagnosis.
                  </p>
                  <button className="glass-button px-6 py-3 rounded-lg font-semibold text-blue-600 hover:text-blue-700">
                    Generate Referral Note
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Offline Capability Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12"
        >
          <div className="glass-card rounded-2xl p-8 text-center">
            <FaRobot className="text-4xl text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Offline-Capable AI</h3>
            <p className="text-gray-600">
              This tool uses lightweight AI models that can run offline, making it perfect for rural areas with limited internet connectivity.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default SymptomSimulator