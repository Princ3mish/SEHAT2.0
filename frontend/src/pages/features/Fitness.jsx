import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaRunning, FaHeartbeat, FaAppleAlt, FaDumbbell, FaChartLine, FaTrophy } from 'react-icons/fa'

const Fitness = () => {
  const [stepCount, setStepCount] = useState(0)
  const [heartRate, setHeartRate] = useState(0)
  const [caloriesBurned, setCaloriesBurned] = useState(0)
  const [activeMinutes, setActiveMinutes] = useState(0)

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStepCount(prev => prev + Math.floor(Math.random() * 10))
      setHeartRate(65 + Math.floor(Math.random() * 20))
      setCaloriesBurned(prev => prev + Math.floor(Math.random() * 5))
      setActiveMinutes(prev => prev + Math.floor(Math.random() * 2))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const fitnessGoals = [
    { icon: <FaRunning />, title: "Daily Steps", current: stepCount, target: 10000, unit: "steps" },
    { icon: <FaHeartbeat />, title: "Heart Rate", current: heartRate, target: 80, unit: "bpm" },
    { icon: <FaAppleAlt />, title: "Calories Burned", current: caloriesBurned, target: 500, unit: "cal" },
    { icon: <FaDumbbell />, title: "Active Minutes", current: activeMinutes, target: 30, unit: "min" }
  ]

  const recommendations = [
    {
      title: "Morning Walk",
      description: "Start your day with a 30-minute brisk walk to boost metabolism",
      icon: <FaRunning className="text-green-500" />,
      time: "7:00 AM"
    },
    {
      title: "Strength Training",
      description: "Focus on core exercises to build muscle and improve posture",
      icon: <FaDumbbell className="text-blue-500" />,
      time: "6:00 PM"
    },
    {
      title: "Healthy Meal",
      description: "Include more vegetables and lean proteins in your diet",
      icon: <FaAppleAlt className="text-orange-500" />,
      time: "12:00 PM"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            AI Fitness & <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">Recovery Coach</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your personal AI-powered fitness companion that syncs with your wearable devices for personalized recommendations and recovery guidance.
          </p>
        </motion.div>

        {/* Live Metrics Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {fitnessGoals.map((goal, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <div className="text-4xl mb-4 text-blue-600">{goal.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{goal.title}</h3>
              <div className="text-3xl font-black text-blue-600 mb-2">
                {goal.current.toLocaleString()}
                <span className="text-sm font-normal text-gray-600 ml-1">{goal.unit}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-emerald-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600">
                Target: {goal.target.toLocaleString()} {goal.unit}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            🤖 AI-Powered Recommendations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((rec, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{rec.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{rec.title}</h3>
                    <p className="text-gray-600 mb-3">{rec.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full">
                        {rec.time}
                      </span>
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold">
                        Start →
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Wearable Integration Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            📱 Device Integration
          </h2>
          <div className="glass-card rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Google Fit</h3>
                <p className="text-gray-600 mb-4">Sync your step count and activity data</p>
                <button className="glass-button px-6 py-2 rounded-lg text-sm font-semibold">
                  Connect
                </button>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">⏱️</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Mi Band</h3>
                <p className="text-gray-600 mb-4">Track heart rate and sleep patterns</p>
                <button className="glass-button px-6 py-2 rounded-lg text-sm font-semibold">
                  Connect
                </button>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Apple Health</h3>
                <p className="text-gray-600 mb-4">Comprehensive health data integration</p>
                <button className="glass-button px-6 py-2 rounded-lg text-sm font-semibold">
                  Connect
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Achievement Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            🏆 Recent Achievements
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="glass-card rounded-xl p-4 text-center"
            >
              <FaTrophy className="text-3xl text-yellow-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900">10K Steps</h3>
              <p className="text-sm text-gray-600">Daily goal achieved!</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="glass-card rounded-xl p-4 text-center"
            >
              <FaChartLine className="text-3xl text-green-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900">Streak Master</h3>
              <p className="text-sm text-gray-600">7 day workout streak</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="glass-card rounded-xl p-4 text-center"
            >
              <FaHeartbeat className="text-3xl text-red-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900">Heart Healthy</h3>
              <p className="text-sm text-gray-600">Optimal heart rate maintained</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Fitness