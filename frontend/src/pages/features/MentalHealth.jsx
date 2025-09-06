import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaBrain, FaMicrophone, FaComment, FaSmile, FaMeh, FaFrown, FaHeart, FaShieldAlt } from 'react-icons/fa'

const MentalHealth = () => {
  const [currentEmotion, setCurrentEmotion] = useState(null)
  const [isRecording, setIsRecording] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Hello! I\'m here to support your mental well-being. How are you feeling today?' }
  ])
  const [currentMessage, setCurrentMessage] = useState('')

  const emotions = [
    { name: 'Happy', icon: <FaSmile />, color: 'text-yellow-500', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' },
    { name: 'Neutral', icon: <FaMeh />, color: 'text-gray-500', bgColor: 'bg-gray-50', borderColor: 'border-gray-200' },
    { name: 'Sad', icon: <FaFrown />, color: 'text-blue-500', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
    { name: 'Anxious', icon: <FaHeart />, color: 'text-red-500', bgColor: 'bg-red-50', borderColor: 'border-red-200' },
    { name: 'Stressed', icon: <FaBrain />, color: 'text-purple-500', bgColor: 'bg-purple-50', borderColor: 'border-purple-200' }
  ]

  const supportResources = [
    {
      title: 'Crisis Support',
      description: '24/7 emergency mental health support',
      icon: <FaShieldAlt className="text-red-500" />,
      contact: 'Call: 1-800-950-NAMI (6264)',
      urgent: true
    },
    {
      title: 'Therapy Sessions',
      description: 'Connect with licensed therapists',
      icon: <FaComment className="text-blue-500" />,
      contact: 'Available in your dashboard',
      urgent: false
    },
    {
      title: 'Mindfulness Exercises',
      description: 'Guided meditation and breathing exercises',
      icon: <FaBrain className="text-green-500" />,
      contact: 'Start session below',
      urgent: false
    }
  ]

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return

    const userMessage = { type: 'user', text: currentMessage }
    setChatMessages(prev => [...prev, userMessage])

    // Simulate bot response
    setTimeout(() => {
      const responses = [
        "I understand how you're feeling. It's completely normal to have these emotions.",
        "Thank you for sharing that with me. Would you like to talk more about what's on your mind?",
        "Remember that you're not alone in this. Many people experience similar feelings.",
        "Taking care of your mental health is a sign of strength. How can I support you today?",
        "It's okay to not be okay sometimes. What would help you feel better right now?"
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setChatMessages(prev => [...prev, { type: 'bot', text: randomResponse }])
    }, 1000)

    setCurrentMessage('')
  }

  const handleEmotionSelect = (emotion) => {
    setCurrentEmotion(emotion)
    // Simulate emotion detection alert
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        type: 'system',
        text: `I've detected that you're feeling ${emotion.name.toLowerCase()}. Would you like to talk about it?`
      }])
    }, 500)
  }

  const startVoiceAnalysis = () => {
    setIsRecording(true)
    // Simulate voice recording
    setTimeout(() => {
      setIsRecording(false)
      const detectedEmotion = emotions[Math.floor(Math.random() * emotions.length)]
      setCurrentEmotion(detectedEmotion)
      setChatMessages(prev => [...prev, {
        type: 'system',
        text: `Voice analysis complete. You seem to be feeling ${detectedEmotion.name.toLowerCase()}.`
      }])
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Mental Health <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Support</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI-powered emotion detection and real-time mental health support during consultations and conversations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Support */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-card rounded-2xl p-6 h-[600px] flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <FaBrain className="text-2xl text-purple-600" />
                <h2 className="text-xl font-bold text-gray-900">AI Mental Health Assistant</h2>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {chatMessages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-blue-500 text-white'
                        : message.type === 'system'
                        ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {message.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Share how you're feeling..."
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  Send
                </button>
              </div>
            </div>
          </motion.div>

          {/* Emotion Detection & Resources */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Current Emotion Display */}
            {currentEmotion && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`glass-card rounded-2xl p-6 text-center ${currentEmotion.bgColor} border ${currentEmotion.borderColor}`}
              >
                <div className={`text-4xl mb-3 ${currentEmotion.color}`}>
                  {currentEmotion.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Current Mood</h3>
                <p className={`text-lg font-semibold ${currentEmotion.color}`}>
                  {currentEmotion.name}
                </p>
              </motion.div>
            )}

            {/* Voice Analysis */}
            <div className="glass-card rounded-2xl p-6">
              <div className="text-center">
                <button
                  onClick={startVoiceAnalysis}
                  disabled={isRecording}
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all ${
                    isRecording
                      ? 'bg-red-500 text-white animate-pulse'
                      : 'bg-purple-500 text-white hover:bg-purple-600'
                  }`}
                >
                  {isRecording ? <FaMicrophone /> : <FaMicrophone />}
                </button>
                <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                  {isRecording ? 'Analyzing Voice...' : 'Voice Analysis'}
                </h3>
                <p className="text-sm text-gray-600">
                  {isRecording
                    ? 'Please speak naturally...'
                    : 'Click to analyze your voice for emotion detection'
                  }
                </p>
              </div>
            </div>

            {/* Quick Emotion Selection */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">How are you feeling?</h3>
              <div className="grid grid-cols-5 gap-2">
                {emotions.map((emotion, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleEmotionSelect(emotion)}
                    className={`p-3 rounded-lg transition-all ${emotion.bgColor} ${emotion.borderColor} border hover:shadow-md`}
                  >
                    <div className={`text-xl ${emotion.color}`}>
                      {emotion.icon}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Support Resources */}
            <div className="space-y-3">
              {supportResources.map((resource, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`glass-card rounded-xl p-4 ${resource.urgent ? 'border-l-4 border-red-500' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-xl mt-1">{resource.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
                      <p className="text-xs text-blue-600 font-medium">{resource.contact}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Privacy Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12"
        >
          <div className="glass-card rounded-2xl p-8 text-center">
            <FaShieldAlt className="text-4xl text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Your Privacy Matters</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              All conversations and emotion data are encrypted and stored securely. Our AI analysis helps provide better support
              while maintaining complete confidentiality and HIPAA compliance.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default MentalHealth