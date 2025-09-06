import React, { useState, useEffect } from 'react';
import axios from 'axios';

const VaccinationScheduler = ({ pregnancyId }) => {
  const [vaccinationData, setVaccinationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedVaccine, setSelectedVaccine] = useState(null);

  useEffect(() => {
    fetchVaccinationData();
  }, [pregnancyId]);

  const fetchVaccinationData = async () => {
    try {
      const response = await axios.get(`/api/maternity/vaccinations/${pregnancyId}`, {
        withCredentials: true
      });
      setVaccinationData(response.data);
    } catch (error) {
      console.error('Error fetching vaccination data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVaccinationComplete = async (vaccineData) => {
    try {
      await axios.post(`/api/maternity/vaccinations/${pregnancyId}`, {
        vaccineName: vaccineData.name,
        doseNumber: vaccineData.doses,
        date: new Date().toISOString().split('T')[0],
        completed: true
      }, {
        withCredentials: true
      });

      setShowForm(false);
      setSelectedVaccine(null);
      fetchVaccinationData();
    } catch (error) {
      console.error('Error logging vaccination:', error);
      alert('Failed to log vaccination. Please try again.');
    }
  };

  const getVaccineStatus = (vaccine) => {
    if (!vaccinationData?.vaccinations) return 'pending';

    const completedVaccinations = vaccinationData.vaccinations.filter(
      v => v.vaccineName === vaccine.name && v.completed
    );

    if (completedVaccinations.length >= vaccine.doses) {
      return 'completed';
    } else if (completedVaccinations.length > 0) {
      return 'partial';
    }

    // Check if due soon (within 2 weeks)
    const currentWeek = Math.floor((new Date() - new Date()) / (7 * 24 * 60 * 60 * 1000)); // This should come from pregnancy data
    const dueWeek = vaccine.weeks;
    const weeksUntilDue = dueWeek - currentWeek;

    if (weeksUntilDue <= 2 && weeksUntilDue > 0) {
      return 'due-soon';
    } else if (weeksUntilDue < 0) {
      return 'overdue';
    }

    return 'pending';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'partial': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'due-soon': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'overdue': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✅';
      case 'partial': return '⏳';
      case 'due-soon': return '🔔';
      case 'overdue': return '⚠️';
      default: return '📅';
    }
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Vaccination Schedule</h2>
          <p className="text-gray-600">Track your baby's vaccination schedule and reminders</p>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            {showForm ? 'Cancel' : '+ Log Vaccination'}
          </button>
        </div>
      </div>

      {/* Guidelines */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-3">Important Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <h4 className="font-semibold mb-2">ICMR Recommendations:</h4>
            <p>{vaccinationData?.guidelines?.icmr}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">WHO Guidelines:</h4>
            <p>{vaccinationData?.guidelines?.who}</p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-blue-100 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> {vaccinationData?.guidelines?.catchUp}
          </p>
        </div>
      </div>

      {/* Manual Vaccination Logging Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Log Vaccination</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const vaccineName = formData.get('vaccineName');
            const doseNumber = parseInt(formData.get('doseNumber'));
            const date = formData.get('date');

            handleVaccinationComplete({
              name: vaccineName,
              doses: doseNumber,
              date
            });
          }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vaccine Name</label>
                <input
                  type="text"
                  name="vaccineName"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                  placeholder="e.g., DTP"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dose Number</label>
                <input
                  type="number"
                  name="doseNumber"
                  min="1"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Administered</label>
                <input
                  type="date"
                  name="date"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
            </div>
            <div className="mt-6">
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Log Vaccination
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Vaccination Schedule */}
      <div className="space-y-6">
        {vaccinationData?.schedule?.map((ageGroup, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{ageGroup.age}</h3>
                <p className="text-gray-600">Week {ageGroup.weeks}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">
                  {ageGroup.vaccines.filter(v => getVaccineStatus(v) === 'completed').length}/{ageGroup.vaccines.length}
                </div>
                <div className="text-sm text-gray-600">vaccines completed</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ageGroup.vaccines.map((vaccine, vaccineIndex) => {
                const status = getVaccineStatus(vaccine);

                return (
                  <div
                    key={vaccineIndex}
                    className={`border-2 rounded-xl p-4 transition-all duration-300 ${
                      status === 'completed' ? 'border-green-200 bg-green-50' :
                      status === 'due-soon' ? 'border-yellow-200 bg-yellow-50' :
                      status === 'overdue' ? 'border-red-200 bg-red-50' :
                      'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{vaccine.name}</h4>
                        <p className="text-sm text-gray-600">{vaccine.fullName}</p>
                      </div>
                      <div className="text-2xl ml-2">{getStatusIcon(status)}</div>
                    </div>

                    <p className="text-sm text-gray-700 mb-3">{vaccine.description}</p>

                    <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                      <span>Dose: {vaccine.doses}</span>
                      <span>Route: {vaccine.route}</span>
                    </div>

                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
                      {status === 'completed' ? 'Completed' :
                       status === 'partial' ? 'Partially Complete' :
                       status === 'due-soon' ? 'Due Soon' :
                       status === 'overdue' ? 'Overdue' :
                       'Pending'}
                    </div>

                    {status !== 'completed' && (
                      <button
                        onClick={() => handleVaccinationComplete(vaccine)}
                        className="mt-3 w-full px-3 py-2 bg-pink-500 hover:bg-pink-600 text-white text-xs font-medium rounded-lg transition-colors duration-200"
                      >
                        Mark as Complete
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Vaccination History */}
      {vaccinationData?.vaccinations?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Vaccination History</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Vaccine</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Dose</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {vaccinationData.vaccinations
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .map((vaccination, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900 font-medium">
                      {vaccination.vaccineName}
                    </td>
                    <td className="py-3 px-4 text-gray-900">
                      {vaccination.doseNumber}
                    </td>
                    <td className="py-3 px-4 text-gray-900">
                      {new Date(vaccination.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        vaccination.completed
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {vaccination.completed ? 'Completed' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Reminder Settings */}
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-purple-900 mb-3">Reminder Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl mb-2">📅</div>
            <div className="text-sm text-purple-800">
              <strong>Advance Notice:</strong> {vaccinationData?.reminderSettings?.advanceNotice} days
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">⏰</div>
            <div className="text-sm text-purple-800">
              <strong>Overdue Grace:</strong> {vaccinationData?.reminderSettings?.overdueGrace} days
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">📱</div>
            <div className="text-sm text-purple-800">
              <strong>Notifications:</strong> {vaccinationData?.reminderSettings?.notificationTypes?.join(', ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VaccinationScheduler;