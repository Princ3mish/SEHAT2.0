import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AppointmentReminders = ({ pregnancyId }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    type: 'Regular Checkup',
    notes: '',
    doctorName: ''
  });

  useEffect(() => {
    fetchAppointments();
  }, [pregnancyId]);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get(`/api/maternity/appointments/${pregnancyId}`, {
        withCredentials: true
      });
      setAppointments(response.data.appointments || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/maternity/appointments/${pregnancyId}`, formData, {
        withCredentials: true
      });

      setFormData({
        date: '',
        type: 'Regular Checkup',
        notes: '',
        doctorName: ''
      });
      setShowForm(false);
      fetchAppointments();
    } catch (error) {
      console.error('Error logging appointment:', error);
      alert('Failed to log appointment. Please try again.');
    }
  };

  const getAppointmentStatus = (appointment) => {
    const now = new Date();
    const appointmentDate = new Date(appointment.date);

    if (appointmentDate < now) {
      return 'completed';
    } else if (appointmentDate.toDateString() === now.toDateString()) {
      return 'today';
    } else {
      const daysUntil = Math.floor((appointmentDate - now) / (1000 * 60 * 60 * 24));
      if (daysUntil <= 7) {
        return 'upcoming';
      }
      return 'scheduled';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'today': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'upcoming': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✅';
      case 'today': return '📅';
      case 'upcoming': return '🔔';
      default: return '📋';
    }
  };

  const appointmentTypes = [
    'Regular Checkup',
    'Ultrasound',
    'Blood Test',
    'Specialist Consultation',
    'Emergency Visit',
    'Postnatal Checkup',
    'Vaccination',
    'Other'
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Appointment Reminders</h2>
          <p className="text-gray-600">Keep track of all your medical appointments</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {showForm ? 'Cancel' : '+ Schedule Appointment'}
        </button>
      </div>

      {/* Add Appointment Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Schedule New Appointment</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Date</label>
              <input
                type="datetime-local"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
              >
                {appointmentTypes.map((type, index) => (
                  <option key={index} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Doctor Name</label>
              <input
                type="text"
                value={formData.doctorName}
                onChange={(e) => setFormData({...formData, doctorName: e.target.value})}
                placeholder="Dr. Smith"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="Any special instructions or reminders..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Schedule Appointment
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Appointments List */}
      <div className="space-y-4">
        {appointments.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Appointments Yet</h3>
            <p className="text-gray-600">Schedule your first appointment to start tracking your healthcare visits.</p>
          </div>
        ) : (
          appointments
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((appointment, index) => {
              const status = getAppointmentStatus(appointment);
              const appointmentDate = new Date(appointment.date);

              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl shadow-lg p-6 border-l-4 transition-all duration-300 ${
                    status === 'completed' ? 'border-l-green-500' :
                    status === 'today' ? 'border-l-blue-500' :
                    status === 'upcoming' ? 'border-l-yellow-500' :
                    'border-l-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="text-2xl">{getStatusIcon(status)}</div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{appointment.type}</h3>
                          {appointment.doctorName && (
                            <p className="text-sm text-gray-600">with {appointment.doctorName}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-600">Date & Time</p>
                          <p className="font-medium text-gray-900">
                            {appointmentDate.toLocaleDateString()} at {appointmentDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Status</p>
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(status)}`}>
                            {status === 'completed' ? 'Completed' :
                             status === 'today' ? 'Today' :
                             status === 'upcoming' ? 'Upcoming' :
                             'Scheduled'}
                          </span>
                        </div>
                      </div>

                      {appointment.notes && (
                        <div className="mb-4">
                          <p className="text-sm text-gray-600 mb-1">Notes</p>
                          <p className="text-gray-800 bg-gray-50 p-3 rounded-lg">{appointment.notes}</p>
                        </div>
                      )}

                      {status === 'upcoming' && (
                        <div className="flex items-center text-sm text-yellow-700 bg-yellow-50 p-3 rounded-lg">
                          <span className="mr-2">⏰</span>
                          Upcoming appointment in {Math.floor((appointmentDate - new Date()) / (1000 * 60 * 60 * 24))} days
                        </div>
                      )}

                      {status === 'today' && (
                        <div className="flex items-center text-sm text-blue-700 bg-blue-50 p-3 rounded-lg">
                          <span className="mr-2">📅</span>
                          Your appointment is today!
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
        )}
      </div>

      {/* Quick Stats */}
      {appointments.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {appointments.filter(a => getAppointmentStatus(a) === 'completed').length}
            </div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {appointments.filter(a => getAppointmentStatus(a) === 'upcoming').length}
            </div>
            <div className="text-sm text-gray-600">Upcoming</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {appointments.filter(a => getAppointmentStatus(a) === 'today').length}
            </div>
            <div className="text-sm text-gray-600">Today</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {appointments.length}
            </div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
        </div>
      )}

      {/* Reminder Settings */}
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-purple-900 mb-3">Appointment Reminders</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl mb-2">📱</div>
            <div className="text-sm text-purple-800">
              <strong>Push Notifications:</strong> Get reminded 24 hours before appointments
            </div>
          </div>
          <div>
            <div className="text-2xl mb-2">📧</div>
            <div className="text-sm text-purple-800">
              <strong>Email Reminders:</strong> Receive email confirmations and updates
            </div>
          </div>
          <div>
            <div className="text-2xl mb-2">💬</div>
            <div className="text-sm text-purple-800">
              <strong>SMS Alerts:</strong> Text reminders for important appointments
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentReminders;