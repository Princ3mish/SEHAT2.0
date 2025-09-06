import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ReviewsSlider from '../components/ReviewsSlider'
import FeaturedCareAreas from '../components/FeaturedCareAreas'

const Home = () => {
  const [showReviews, setShowReviews] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight

      // Show reviews when scrolled down 50% of viewport
      if (scrollY > windowHeight * 0.5) {
        setShowReviews(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Glassmorphic Hero Section */}
      <div className='relative min-h-screen flex items-center justify-center overflow-hidden'>
        {/* Background with subtle gradient and blur */}
        <div className='absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'>
          <div className='absolute inset-0 bg-white/20 backdrop-blur-3xl'></div>
        </div>

        {/* Enhanced Dynamic Background */}
        <div className='absolute inset-0 overflow-hidden'>
          {/* Large floating orbs */}
          <div className='absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-xl animate-pulse'></div>
          <div className='absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-emerald-200/30 to-blue-200/30 rounded-full blur-xl animate-pulse delay-1000'></div>
          <div className='absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-xl animate-pulse delay-500'></div>

          {/* Additional floating elements */}
          <div className='absolute top-32 right-32 w-20 h-20 bg-gradient-to-r from-pink-200/25 to-orange-200/25 rounded-full blur-lg animate-bounce delay-700'></div>
          <div className='absolute bottom-32 left-32 w-28 h-28 bg-gradient-to-r from-cyan-200/30 to-teal-200/30 rounded-full blur-xl animate-pulse delay-300'></div>
          <div className='absolute top-3/4 right-1/4 w-16 h-16 bg-gradient-to-r from-indigo-200/35 to-blue-200/35 rounded-full blur-md animate-ping delay-1000'></div>

          {/* Geometric shapes */}
          <div className='absolute top-40 left-1/3 w-12 h-12 bg-gradient-to-r from-emerald-300/20 to-blue-300/20 rotate-45 blur-sm animate-spin' style={{animationDuration: '20s'}}></div>
          <div className='absolute bottom-40 right-1/3 w-18 h-18 bg-gradient-to-r from-purple-300/25 to-pink-300/25 rotate-12 blur-md animate-pulse delay-1500'></div>

          {/* Subtle grid pattern */}
          <div className='absolute inset-0 opacity-5'>
            <div className='absolute inset-0' style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.15) 1px, transparent 0)`,
              backgroundSize: '50px 50px'
            }}></div>
          </div>

          {/* Animated gradient overlay */}
          <div className='absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/10 to-transparent animate-pulse'></div>
        </div>

        {/* Main Content */}
        <div className='relative z-10 text-center px-6 max-w-4xl mx-auto'>
          {/* Enhanced Brand */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className='mb-16'
          >
            {/* Logo Container */}
            <div className='relative mb-8'>
              <motion.h1
                className='text-8xl lg:text-9xl xl:text-[12rem] font-black mb-4 leading-none'
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span className='bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent drop-shadow-2xl'>
                  SEHAT
                </span>
              </motion.h1>

              {/* Decorative Elements */}
              <div className='absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse'></div>
              <div className='absolute -bottom-2 -right-2 w-6 h-6 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full animate-pulse delay-1000'></div>
              <div className='absolute top-1/2 -left-8 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse delay-500'></div>
            </div>

            {/* Tagline with enhanced styling */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className='relative'
            >
              <p className='text-2xl lg:text-3xl text-gray-700 font-semibold mb-2'>
                Your Health, Our Priority
              </p>
              <div className='w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mx-auto'></div>
            </motion.div>
          </motion.div>

          {/* Glass Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='flex flex-col sm:flex-row gap-8 justify-center items-center'
          >
            <Link to="/select">
              <button className='glass-button px-12 py-6 text-xl font-bold text-gray-800 rounded-2xl hover:text-gray-900 transition-all duration-300 min-w-[200px]'>
                Get Started
              </button>
            </Link>
            <Link to="/features">
              <button className='glass-button px-12 py-6 text-xl font-bold text-gray-800 rounded-2xl hover:text-gray-900 transition-all duration-300 min-w-[200px]'>
                Learn More
              </button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Reviews Slider - Appears on scroll */}
      {showReviews && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='py-16 px-6'
        >
          <ReviewsSlider />
        </motion.div>
      )}

      {/* Featured Care Areas */}
      <div className='py-20 px-6'>
        <FeaturedCareAreas />
      </div>

    </>
  )
}

export default Home