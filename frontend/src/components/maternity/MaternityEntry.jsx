import React from 'react';
import { Link } from 'react-router-dom';

const MaternityEntry = () => {
  return (
    <Link to="/features/maternity" className="group">
      <div className='relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden'>
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

        {/* Icon */}
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 text-white text-2xl mb-6 shadow-lg group-hover:rotate-12 transition-transform duration-300`}>
          👶
        </div>

        {/* Content */}
        <div className='relative z-10'>
          <h3 className='text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors'>
            Pregnancy & Child Growth Tracker
          </h3>
          <p className='text-gray-600 leading-relaxed mb-6'>
            Comprehensive pregnancy timeline, baby growth tracking, vaccination scheduler, and AI-powered advice for expecting mothers and parents.
          </p>

          {/* CTA */}
          <div className={`inline-flex items-center text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text font-semibold group-hover:translate-x-1 transition-transform duration-300`}>
            Start Your Journey
            <svg className='w-4 h-4 ml-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MaternityEntry;