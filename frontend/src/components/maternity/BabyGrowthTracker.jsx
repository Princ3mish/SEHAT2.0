import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, BarChart, Bar } from 'recharts';

const BabyGrowthTracker = ({ pregnancyId }) => {
  const [growthData, setGrowthData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    headCircumference: '',
    ageInMonths: '',
    gender: 'boy',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchGrowthData();
  }, [pregnancyId]);

  const fetchGrowthData = async () => {
    try {
      const response = await axios.get(`/api/maternity/baby/growth/${pregnancyId}`, {
        withCredentials: true
      });
      setGrowthData(response.data);
    } catch (error) {
      console.error('Error fetching growth data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/maternity/baby/growth/${pregnancyId}`, formData, {
        withCredentials: true
      });

      setFormData({
        height: '',
        weight: '',
        headCircumference: '',
        ageInMonths: '',
        gender: 'boy',
        date: new Date().toISOString().split('T')[0]
      });
      setShowForm(false);
      fetchGrowthData();
    } catch (error) {
      console.error('Error logging growth:', error);
      alert('Failed to log growth data. Please try again.');
    }
  };

  const prepareChartData = (type) => {
    if (!growthData?.growthHistory) return [];

    return growthData.growthHistory.map(entry => ({
      age: entry.ageInMonths,
      value: entry.measurements[type],
      percentile: entry.percentiles?.[type] || null,
      date: new Date(entry.date).toLocaleDateString()
    })).sort((a, b) => a.age - b.age);
  };

  const CustomTooltip = ({ active, payload, label, type }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium">{`Age: ${label} months`}</p>
          <p className="text-blue-600">{`${type}: ${data.value} ${growthData?.units?.[type] || ''}`}</p>
          {data.percentile && (
            <p className="text-green-600">{`Percentile: ${data.percentile.toFixed(1)}th`}</p>
          )}
          <p className="text-gray-500 text-sm">{`Date: ${data.date}`}</p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-pink-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to main content
      </a>

      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Baby Growth Tracker</h1>
          <p className="text-gray-600">Monitor your baby's growth with percentile charts</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
          aria-expanded={showForm}
          aria-controls="growth-form"
        >
          {showForm ? 'Cancel' : '+ Add Measurement'}
        </button>
      </header>

      {/* Add Measurement Form */}
      {showForm && (
        <div
          id="growth-form"
          className="bg-white rounded-2xl shadow-lg p-6"
          role="region"
          aria-labelledby="form-title"
        >
          <h3 id="form-title" className="text-lg font-bold text-gray-900 mb-4">Add Growth Measurement</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="age-months"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Age (months) *
              </label>
              <input
                id="age-months"
                type="number"
                min="0"
                max="24"
                step="0.1"
                value={formData.ageInMonths}
                onChange={(e) => {
                  const value = parseFloat(e.target.value);
                  if (value >= 0 && value <= 24) {
                    setFormData({...formData, ageInMonths: e.target.value});
                  }
                }}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                required
                aria-describedby="age-help"
                aria-invalid={formData.ageInMonths && (parseFloat(formData.ageInMonths) < 0 || parseFloat(formData.ageInMonths) > 24)}
              />
              <p id="age-help" className="text-xs text-gray-500 mt-1">
                Enter age in months (0-24)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({...formData, gender: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
              >
                <option value="boy">Boy</option>
                <option value="girl">Girl</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="height-cm"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Height (cm)
              </label>
              <input
                id="height-cm"
                type="number"
                min="30"
                max="120"
                step="0.1"
                value={formData.height}
                onChange={(e) => {
                  const value = parseFloat(e.target.value);
                  if (!value || (value >= 30 && value <= 120)) {
                    setFormData({...formData, height: e.target.value});
                  }
                }}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                aria-describedby="height-help"
                aria-invalid={formData.height && (parseFloat(formData.height) < 30 || parseFloat(formData.height) > 120)}
              />
              <p id="height-help" className="text-xs text-gray-500 mt-1">
                Typical range: 30-120 cm
              </p>
            </div>

            <div>
              <label
                htmlFor="weight-kg"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Weight (kg)
              </label>
              <input
                id="weight-kg"
                type="number"
                min="1"
                max="25"
                step="0.01"
                value={formData.weight}
                onChange={(e) => {
                  const value = parseFloat(e.target.value);
                  if (!value || (value >= 1 && value <= 25)) {
                    setFormData({...formData, weight: e.target.value});
                  }
                }}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                aria-describedby="weight-help"
                aria-invalid={formData.weight && (parseFloat(formData.weight) < 1 || parseFloat(formData.weight) > 25)}
              />
              <p id="weight-help" className="text-xs text-gray-500 mt-1">
                Typical range: 1-25 kg
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Head Circumference (cm)</label>
              <input
                type="number"
                min="30"
                max="55"
                step="0.1"
                value={formData.headCircumference}
                onChange={(e) => setFormData({...formData, headCircumference: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Save Measurement
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Growth Charts */}
      {growthData?.growthHistory?.length > 0 ? (
        <div id="main-content" className="grid grid-cols-1 lg:grid-cols-2 gap-8" role="region" aria-labelledby="charts-title">
          <h2 id="charts-title" className="sr-only">Growth Charts</h2>
          {/* Height Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Height Growth Chart</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={prepareChartData('height')}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="age" label={{ value: 'Age (months)', position: 'insideBottom', offset: -5 }} />
                  <YAxis label={{ value: 'Height (cm)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip content={<CustomTooltip type="Height" />} />
                  <Legend />
                  <ReferenceLine y={50} stroke="#10b981" strokeDasharray="5 5" label="5th percentile" />
                  <ReferenceLine y={75} stroke="#059669" strokeDasharray="5 5" label="50th percentile" />
                  <ReferenceLine y={90} stroke="#047857" strokeDasharray="5 5" label="95th percentile" />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#ec4899"
                    strokeWidth={3}
                    dot={{ fill: '#ec4899', strokeWidth: 2, r: 6 }}
                    name="Your Baby"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Weight Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Weight Growth Chart</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={prepareChartData('weight')}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="age" />
                  <YAxis label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip content={<CustomTooltip type="Weight" />} />
                  <Legend />
                  <Bar dataKey="value" fill="#8b5cf6" name="Your Baby" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Head Circumference Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6 lg:col-span-2">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Head Circumference Growth Chart</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={prepareChartData('headCircumference')}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="age" label={{ value: 'Age (months)', position: 'insideBottom', offset: -5 }} />
                  <YAxis label={{ value: 'Head Circumference (cm)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip content={<CustomTooltip type="Head Circumference" />} />
                  <Legend />
                  <ReferenceLine y={35} stroke="#10b981" strokeDasharray="5 5" label="5th percentile" />
                  <ReferenceLine y={40} stroke="#059669" strokeDasharray="5 5" label="50th percentile" />
                  <ReferenceLine y={45} stroke="#047857" strokeDasharray="5 5" label="95th percentile" />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#06b6d4"
                    strokeWidth={3}
                    dot={{ fill: '#06b6d4', strokeWidth: 2, r: 6 }}
                    name="Your Baby"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No Growth Data Yet</h3>
          <p className="text-gray-600">Start tracking your baby's growth by adding the first measurement above.</p>
        </div>
      )}

      {/* Growth History Table */}
      {growthData?.growthHistory?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Growth History</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Age</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Height (cm)</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Weight (kg)</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Head (cm)</th>
                </tr>
              </thead>
              <tbody>
                {growthData.growthHistory
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .map((entry, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900">
                      {new Date(entry.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-gray-900">
                      {entry.ageInMonths} months
                    </td>
                    <td className="py-3 px-4 text-gray-900">
                      {entry.measurements.height || '-'}
                    </td>
                    <td className="py-3 px-4 text-gray-900">
                      {entry.measurements.weight || '-'}
                    </td>
                    <td className="py-3 px-4 text-gray-900">
                      {entry.measurements.headCircumference || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default BabyGrowthTracker;