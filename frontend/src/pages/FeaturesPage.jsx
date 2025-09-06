import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const FeaturesPage = () => {
  const features = [
    {
      title: 'AI-Powered Doctor Recommendations',
      description: 'Get personalized doctor recommendations based on your symptoms and medical history using advanced AI algorithms.',
      icon: '🤖',
      benefits: ['Smart Matching', 'Symptom Analysis', 'Medical History Integration'],
      route: '/book',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Secure Health Document Storage',
      description: 'Store all your medical documents, lab reports, and prescriptions in a secure, encrypted vault accessible anytime.',
      icon: '🔐',
      benefits: ['End-to-End Encryption', 'Cloud Backup', 'Easy Access'],
      route: '/vault',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Smart Medicine Reminders',
      description: 'Never miss a dose with intelligent reminders sent via Telegram, with medication tracking and refill alerts.',
      icon: '💊',
      benefits: ['Telegram Integration', 'Refill Alerts', 'Progress Tracking'],
      route: '/track',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'AI Treatment Planner',
      description: 'Receive personalized treatment plans with medication schedules, diet recommendations, and recovery timelines.',
      icon: '🧠',
      benefits: ['Personalized Plans', 'Diet Integration', 'Progress Monitoring'],
      route: '/treatment',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      title: 'Lab Report Decoder',
      description: 'Upload lab reports and get AI-powered explanations in simple language with actionable insights.',
      icon: '📊',
      benefits: ['Instant Analysis', 'Simple Explanations', 'Actionable Insights'],
      route: '/features/auto-explain',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Maternity Care Companion',
      description: 'Comprehensive pregnancy tracking with AI advice, baby growth monitoring, and vaccination schedules.',
      icon: '🤰',
      benefits: ['Pregnancy Timeline', 'Growth Tracking', 'AI Health Advice'],
      route: '/features/maternity',
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: 'AI Fitness & Recovery Coach',
      description: 'Sync with wearables for personalized fitness recommendations and recovery tracking with live health metrics.',
      icon: '🏃‍♂️',
      benefits: ['Wearable Sync', 'Live Metrics', 'Recovery Plans'],
      route: '/fitness',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Symptom Simulator',
      description: 'Advanced symptom analysis for rural health workers with multi-language support and offline capabilities.',
      icon: '🔍',
      benefits: ['Multi-language', 'Offline Mode', 'Risk Assessment'],
      route: '/symptom-simulator',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Mental Health Monitor',
      description: 'Real-time emotion detection during consultations with gentle alerts and mental health check-in suggestions.',
      icon: '🧠',
      benefits: ['Emotion Detection', 'Real-time Analysis', 'Gentle Alerts'],
      route: '/mental-health',
      color: 'from-violet-500 to-purple-500'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Active Users' },
    { number: '500+', label: 'Verified Doctors' },
    { number: '1M+', label: 'Appointments Booked' },
    { number: '99.9%', label: 'Uptime' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'>
      {/* Hero Section */}
      <div className='relative py-20 px-6 overflow-hidden'>
        <div className='absolute inset-0 bg-white/20 backdrop-blur-3xl'></div>
        <div className='relative max-w-7xl mx-auto text-center'>
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className='text-5xl lg:text-6xl font-black mb-6'>
              <span className='bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent'>
                Powerful Features
              </span>
            </h1>
            <p className='text-xl text-gray-600 max-w-3xl mx-auto mb-8'>
              Discover the comprehensive healthcare platform that combines cutting-edge AI technology
              with personalized medical care to revolutionize your health journey.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className='grid grid-cols-2 md:grid-cols-4 gap-6 mb-12'
          >
            {stats.map((stat, index) => (
              <div key={index} className='glass-card p-6 rounded-2xl'>
                <div className='text-3xl font-black text-blue-600 mb-2'>{stat.number}</div>
                <div className='text-gray-600 font-medium'>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className='max-w-7xl mx-auto px-6 pb-20'>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className='group'
            >
              <Link to={feature.route} className='block h-full'>
                <div className='glass-card rounded-3xl p-8 h-full transition-all duration-300 hover:shadow-2xl'>
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} text-white text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>

                  {/* Content */}
                  <div className='space-y-4'>
                    <h3 className='text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors'>
                      {feature.title}
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                      {feature.description}
                    </p>

                    {/* Benefits */}
                    <div className='space-y-2'>
                      {feature.benefits.map((benefit, i) => (
                        <div key={i} className='flex items-center text-sm text-gray-600'>
                          <span className='w-2 h-2 bg-green-500 rounded-full mr-3'></span>
                          {benefit}
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className='flex items-center justify-between pt-4'>
                      <span className='text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full'>
                        Try Now
                      </span>
                      <svg className='w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform duration-300' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
                      </svg>
                    </div>
                  </div>

                  {/* Hover effect overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-300`}></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className='text-center mt-16'
        >
          <div className='glass-card rounded-3xl p-8 max-w-4xl mx-auto'>
            <h3 className='text-2xl lg:text-3xl font-bold text-gray-900 mb-4'>
              Ready to Transform Your Healthcare Experience?
            </h3>
            <p className='text-gray-600 mb-6 text-lg'>
              Join thousands of users who have already discovered the future of healthcare.
              Start your journey with SEHAT today.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link to="/select">
                <button className='glass-button px-8 py-4 text-lg font-semibold text-gray-800 rounded-2xl'>
                  Get Started Now
                </button>
              </Link>
              <Link to="/login">
                <button className='glass-button px-8 py-4 text-lg font-semibold text-gray-800 rounded-2xl'>
                  Login to Account
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default FeaturesPage