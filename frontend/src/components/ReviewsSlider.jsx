import React, { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { motion } from 'framer-motion'

const ReviewsSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      name: "Dr. Priya Sharma",
      role: "Cardiologist",
      review: "SEHAT has revolutionized how I manage patient care. The AI-powered recommendations are incredibly accurate and save me valuable time during consultations.",
      rating: 5,
      avatar: "👩‍⚕️"
    },
    {
      name: "Rahul Kumar",
      role: "Patient",
      review: "The medicine tracker feature has been a lifesaver. I never miss my medications anymore, and the reminders are gentle yet effective. Highly recommended!",
      rating: 5,
      avatar: "👨‍💼"
    },
    {
      name: "Dr. Amit Patel",
      role: "General Physician",
      review: "The secure document storage and telemedicine features make it easy to provide continuous care to my patients, even remotely. Excellent platform!",
      rating: 5,
      avatar: "👨‍⚕️"
    },
    {
      name: "Sneha Gupta",
      role: "Working Professional",
      review: "As someone with a busy schedule, SEHAT's appointment booking system is incredibly convenient. I can book consultations anytime, anywhere.",
      rating: 5,
      avatar: "👩‍💻"
    },
    {
      name: "Dr. Rajesh Verma",
      role: "Pediatrician",
      review: "The maternity tracking features are comprehensive and user-friendly. My patients love how easy it is to monitor their pregnancy journey.",
      rating: 5,
      avatar: "👨‍⚕️"
    }
  ]

  return (
    <div className='max-w-6xl mx-auto'>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className='text-center mb-12'
      >
        <h2 className='text-4xl lg:text-5xl font-black text-gray-900 mb-4'>
          What Our <span className='bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent'>Users Say</span>
        </h2>
        <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
          Real experiences from healthcare professionals and patients who trust SEHAT
        </p>
      </motion.div>

      <div className='glass-card rounded-3xl p-8 md:p-12'>
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          centeredSlides={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={true}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className='reviews-swiper'
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className='text-center max-w-4xl mx-auto'
              >
                {/* Rating Stars */}
                <div className='flex justify-center mb-6'>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className='text-2xl text-yellow-400'>⭐</span>
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className='text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8 italic'>
                  "{testimonial.review}"
                </blockquote>

                {/* Author Info */}
                <div className='flex flex-col items-center'>
                  <div className='text-4xl mb-4'>{testimonial.avatar}</div>
                  <h4 className='text-xl font-bold text-gray-900 mb-1'>
                    {testimonial.name}
                  </h4>
                  <p className='text-gray-600 font-medium'>
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  )
}

export default ReviewsSlider