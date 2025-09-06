import React from 'react'
import { motion } from 'framer-motion'

const FeaturedCareAreas = () => {
  const careAreas = [
    {
      title: "Bone Marrow Transplant",
      description: "Advanced treatment for blood disorders and certain cancers",
      icon: "🦴",
      link: "https://www.mayoclinic.org/tests-procedures/bone-marrow-transplant/about/pac-20384673",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Brain Aneurysm",
      description: "Comprehensive care for cerebral vascular conditions",
      icon: "🧠",
      link: "https://www.mayoclinic.org/diseases-conditions/brain-aneurysm/symptoms-causes/syc-20361483",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Heart Valve Disease",
      description: "Expert diagnosis and treatment for valvular heart conditions",
      icon: "❤️",
      link: "https://www.mayoclinic.org/diseases-conditions/heart-valve-disease/symptoms-causes/syc-20353727",
      color: "from-red-500 to-pink-500"
    },
    {
      title: "Cancer Care",
      description: "Multidisciplinary approach to oncology treatment and support",
      icon: "🎗️",
      link: "https://www.mayoclinic.org/diseases-conditions/cancer/diagnosis-treatment/drc-20370594",
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Neurological Disorders",
      description: "Specialized care for brain and nervous system conditions",
      icon: "🧠",
      link: "https://www.mayoclinic.org/departments-centers/neurology/overview/ovc-20461797",
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: "Orthopedic Surgery",
      description: "Advanced surgical and non-surgical treatment for musculoskeletal conditions",
      icon: "🦴",
      link: "https://www.mayoclinic.org/departments-centers/orthopedic-surgery/overview/ovc-20459768",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Diabetes Management",
      description: "Comprehensive care for diabetes prevention and treatment",
      icon: "💉",
      link: "https://www.mayoclinic.org/diseases-conditions/diabetes/diagnosis-treatment/drc-20371451",
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "Mental Health",
      description: "Integrated mental health services and support programs",
      icon: "🧠",
      link: "https://www.mayoclinic.org/diseases-conditions/mental-illness/diagnosis-treatment/drc-20374974",
      color: "from-green-500 to-emerald-500"
    }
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
    <div className='max-w-7xl mx-auto'>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className='text-center mb-16'
      >
        <h2 className='text-4xl lg:text-5xl font-black text-gray-900 mb-4'>
          Featured <span className='bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent'>Care Areas</span>
        </h2>
        <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
          Explore our comprehensive healthcare services, powered by advanced medical expertise and cutting-edge technology
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
      >
        {careAreas.map((area, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className='group'
          >
            <a
              href={area.link}
              target="_blank"
              rel="noopener noreferrer"
              className='block h-full'
            >
              <div className='glass-card rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-2xl border border-white/20'>
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${area.color} text-white text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {area.icon}
                </div>

                {/* Content */}
                <div className='space-y-3'>
                  <h3 className='text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors'>
                    {area.title}
                  </h3>
                  <p className='text-gray-600 leading-relaxed text-sm'>
                    {area.description}
                  </p>

                  {/* CTA */}
                  <div className='flex items-center text-sm font-semibold text-transparent bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text group-hover:translate-x-1 transition-transform duration-300'>
                    Learn More
                    <svg className='w-4 h-4 ml-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14' />
                    </svg>
                  </div>
                </div>

                {/* Hover effect overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${area.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              </div>
            </a>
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
            Need Specialized Care?
          </h3>
          <p className='text-gray-600 mb-6 text-lg'>
            Our expert healthcare professionals are here to provide personalized treatment plans
            tailored to your specific medical needs.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='glass-button px-8 py-4 text-lg font-semibold text-gray-800 rounded-2xl'>
              Find a Specialist
            </button>
            <button className='glass-button px-8 py-4 text-lg font-semibold text-gray-800 rounded-2xl'>
              Emergency Care
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default FeaturedCareAreas