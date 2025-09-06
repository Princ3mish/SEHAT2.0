import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const GetStartedModal = ({ onClose }) => {
  const [step, setStep] = useState('auth') // 'auth' | 'role'
  const [selectedRole, setSelectedRole] = useState(null)

  const handleRoleSelect = (role) => {
    setSelectedRole(role)
  }

  const handleContinue = () => {
    if (selectedRole) {
      // Navigate to appropriate signup page
      window.location.href = `/signup/${selectedRole.toLowerCase()}`
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className='fixed inset-0 z-50 flex items-center justify-center p-4'
        onClick={onClose}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className='absolute inset-0 glass-modal'
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className='relative glass-card rounded-3xl p-8 max-w-md w-full mx-4'
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className='absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors'
          >
            <svg className='w-5 h-5 text-gray-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            </svg>
          </button>

          {/* Step 1: Auth Options */}
          {step === 'auth' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className='text-center'
            >
              <h2 className='text-3xl font-black text-gray-900 mb-2'>Get Started</h2>
              <p className='text-gray-600 mb-8'>Choose how you'd like to begin your healthcare journey</p>

              <div className='space-y-4'>
                <Link to="/login" className='block'>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className='w-full glass-button py-4 px-6 text-lg font-semibold text-gray-800 rounded-2xl'
                  >
                    Login to Existing Account
                  </motion.button>
                </Link>

                <button
                  onClick={() => setStep('role')}
                  className='w-full glass-button py-4 px-6 text-lg font-semibold text-gray-800 rounded-2xl'
                >
                  Create New Account
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Role Selection */}
          {step === 'role' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className='text-center'
            >
              <h2 className='text-3xl font-black text-gray-900 mb-2'>Choose Your Role</h2>
              <p className='text-gray-600 mb-8'>Select the option that best describes you</p>

              <div className='space-y-4'>
                {/* Patient Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`glass-card p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    selectedRole === 'Patient' ? 'ring-2 ring-blue-500 bg-blue-50/50' : ''
                  }`}
                  onClick={() => handleRoleSelect('Patient')}
                >
                  <div className='text-4xl mb-4'>👨‍⚕️</div>
                  <h3 className='text-xl font-bold text-gray-900 mb-2'>I'm a Patient</h3>
                  <p className='text-gray-600 text-sm'>Access healthcare services, book appointments, and manage your health records</p>
                </motion.div>

                {/* Doctor Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`glass-card p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    selectedRole === 'Doctor' ? 'ring-2 ring-emerald-500 bg-emerald-50/50' : ''
                  }`}
                  onClick={() => handleRoleSelect('Doctor')}
                >
                  <div className='text-4xl mb-4'>👩‍⚕️</div>
                  <h3 className='text-xl font-bold text-gray-900 mb-2'>I'm a Healthcare Professional</h3>
                  <p className='text-gray-600 text-sm'>Manage patients, provide consultations, and access advanced medical tools</p>
                </motion.div>
              </div>

              {/* Navigation Buttons */}
              <div className='flex gap-4 mt-8'>
                <button
                  onClick={() => setStep('auth')}
                  className='flex-1 glass-button py-3 px-6 text-gray-700 rounded-2xl hover:text-gray-900'
                >
                  Back
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleContinue}
                  disabled={!selectedRole}
                  className={`flex-1 py-3 px-6 text-white font-semibold rounded-2xl transition-all duration-300 ${
                    selectedRole
                      ? 'bg-gradient-to-r from-blue-500 to-emerald-500 hover:shadow-lg'
                      : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  Continue
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default GetStartedModal