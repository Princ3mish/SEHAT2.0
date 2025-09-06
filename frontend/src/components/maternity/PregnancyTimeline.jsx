import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PregnancyTimeline = ({ pregnancyId }) => {
  const [timelineData, setTimelineData] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const response = await axios.get(`/api/maternity/pregnancy/timeline/${pregnancyId}`, {
          withCredentials: true
        });
        setTimelineData(response.data.timeline);
        setCurrentWeek(response.data.currentWeek);
      } catch (error) {
        console.error('Error fetching timeline:', error);
      } finally {
        setLoading(false);
      }
    };

    if (pregnancyId) {
      fetchTimeline();
    }
  }, [pregnancyId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  if (!timelineData) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Unable to load pregnancy timeline.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Progress Overview */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Pregnancy Journey</h2>
          <p className="text-gray-600">You're currently in Week {currentWeek}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Week 1</span>
            <span>Current: Week {currentWeek}</span>
            <span>Week 40</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-pink-400 to-purple-500 h-3 rounded-full transition-all duration-1000"
              style={{ width: `${Math.min((currentWeek / 40) * 100, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Current Trimester */}
        <div className="text-center">
          <div className="inline-block px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium">
            {currentWeek <= 12 ? 'First Trimester' :
             currentWeek <= 26 ? 'Second Trimester' : 'Third Trimester'}
          </div>
        </div>
      </div>

      {/* Timeline by Trimester */}
      {timelineData.trimesters.map((trimester, trimesterIndex) => (
        <div key={trimesterIndex} className="space-y-4">
          <div className={`p-6 rounded-2xl ${trimester.color}`}>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{trimester.name}</h3>
            <p className="text-gray-700 mb-4">{trimester.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trimester.milestones.map((milestone, milestoneIndex) => {
                const isCompleted = currentWeek > milestone.week;
                const isCurrent = Math.abs(currentWeek - milestone.week) <= 1;

                return (
                  <div
                    key={milestoneIndex}
                    className={`bg-white rounded-xl p-4 shadow-md transition-all duration-300 ${
                      isCurrent ? 'ring-2 ring-pink-400 shadow-lg' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        isCompleted ? 'bg-green-500 text-white' :
                        isCurrent ? 'bg-pink-500 text-white animate-bounce' :
                        'bg-gray-200 text-gray-600'
                      }`}>
                        {isCompleted ? '✓' : milestone.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-gray-900">{milestone.title}</h4>
                          <span className="text-xs text-gray-500">Week {milestone.week}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{milestone.description}</p>

                        {isCurrent && (
                          <div className="space-y-1">
                            <h5 className="text-xs font-medium text-gray-700">Tips for this week:</h5>
                            <ul className="text-xs text-gray-600 space-y-1">
                              {milestone.tips.map((tip, tipIndex) => (
                                <li key={tipIndex} className="flex items-start">
                                  <span className="text-pink-500 mr-1">•</span>
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}

      {/* Weekly Tips */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Weekly Wellness Tips</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <span className="text-green-500 mr-2">🥗</span>
              Nutrition
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {timelineData.weeklyTips.nutrition.map((tip, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <span className="text-blue-500 mr-2">🏃‍♀️</span>
              Exercise
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {timelineData.weeklyTips.exercise.map((tip, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <span className="text-purple-500 mr-2">🧘‍♀️</span>
              Self-Care
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {timelineData.weeklyTips.selfCare.map((tip, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PregnancyTimeline;