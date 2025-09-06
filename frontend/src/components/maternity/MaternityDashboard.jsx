import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PregnancyTimeline from './PregnancyTimeline';
import BabyGrowthTracker from './BabyGrowthTracker';
import VaccinationScheduler from './VaccinationScheduler';
import AppointmentReminders from './AppointmentReminders';
import AIAdvicePanel from './AIAdvicePanel';
import NotesJournal from './NotesJournal';

const MaternityDashboard = () => {
  const [pregnancyData, setPregnancyData] = useState(null);
  const [activeTab, setActiveTab] = useState('timeline');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user has an active pregnancy record
    const checkExistingPregnancy = async () => {
      try {
        // In a real app, you'd get this from user context or local storage
        const storedPregnancyId = localStorage.getItem('currentPregnancyId');

        if (storedPregnancyId) {
          const response = await axios.get(`/api/maternity/summary/${storedPregnancyId}`, {
            withCredentials: true
          });
          setPregnancyData(response.data);
        }
      } catch (error) {
        console.error('Error loading pregnancy data:', error);
      } finally {
        setLoading(false);
      }
    };

    checkExistingPregnancy();
  }, []);

  const handleStartPregnancy = async (startData) => {
    try {
      const response = await axios.post('/api/maternity/pregnancy/start', startData, {
        withCredentials: true
      });

      const newPregnancy = response.data.pregnancy;
      setPregnancyData(newPregnancy);
      localStorage.setItem('currentPregnancyId', newPregnancy.id);

      // Navigate to timeline
      setActiveTab('timeline');
    } catch (error) {
      console.error('Error starting pregnancy:', error);
      alert('Failed to start pregnancy tracking. Please try again.');
    }
  };

  const tabs = [
    { id: 'timeline', label: 'Pregnancy Timeline', icon: '📅' },
    { id: 'growth', label: 'Baby Growth', icon: '📈' },
    { id: 'vaccinations', label: 'Vaccinations', icon: '💉' },
    { id: 'appointments', label: 'Appointments', icon: '🏥' },
    { id: 'advice', label: 'AI Advice', icon: '🤖' },
    { id: 'notes', label: 'Notes', icon: '📝' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your pregnancy journey...</p>
        </div>
      </div>
    );
  }

  if (!pregnancyData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">👶</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Your Pregnancy Journey</h1>
            <p className="text-xl text-gray-600">Let's start tracking your amazing journey to motherhood</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Get Started</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const startDate = formData.get('startDate');
              const estimatedDueDate = formData.get('estimatedDueDate');

              if (startDate && estimatedDueDate) {
                handleStartPregnancy({
                  startDate,
                  estimatedDueDate,
                  userId: 'current-user' // In real app, get from auth context
                });
              }
            }}>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Day of Last Menstrual Period
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Due Date
                  </label>
                  <input
                    type="date"
                    name="estimatedDueDate"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Start My Pregnancy Journey ✨
                </button>
              </div>
            </form>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              ⚠️ This tool is for informational purposes only and not a substitute for professional medical advice.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white text-lg">👶</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Pregnancy Tracker</h1>
                <p className="text-sm text-gray-600">
                  Week {pregnancyData.summary?.currentWeek || 0} • Due: {new Date(pregnancyData.summary?.estimatedDueDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-pink-500 text-pink-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'timeline' && <PregnancyTimeline pregnancyId={pregnancyData.id} />}
        {activeTab === 'growth' && <BabyGrowthTracker pregnancyId={pregnancyData.id} />}
        {activeTab === 'vaccinations' && <VaccinationScheduler pregnancyId={pregnancyData.id} />}
        {activeTab === 'appointments' && <AppointmentReminders pregnancyId={pregnancyData.id} />}
        {activeTab === 'advice' && <AIAdvicePanel pregnancyId={pregnancyData.id} />}
        {activeTab === 'notes' && <NotesJournal pregnancyId={pregnancyData.id} />}
      </div>

      {/* Footer Disclaimer */}
      <div className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            ⚠️ This tool is for informational purposes only and not a substitute for professional medical advice.
            Always consult with your healthcare provider for personalized guidance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MaternityDashboard;