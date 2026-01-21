import React, { useEffect } from 'react'
import DoctorDashboard from './pages/DoctorDashboard'
import PatientDashboard from './pages/PatientDashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import SelectRole from './pages/SelectRole'
import { Routes, Route } from 'react-router-dom'
import { useAuthStore } from './store/auth.store.js'
// import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import ConfirmPage from './pages/ConfirmPage.jsx'
import DoctorOnly from './components/DoctorOnly'
import PatientOnly from './components/PatientOnly'
import Navbar from './components/Navbar'
import BookAppointment from './pages/BookAppointment'
import TimeSlot from './pages/TimeSlot.jsx'
import RestrictedRoute from './components/RestrictedRoute.jsx'
import Reminder from './pages/features/Reminder.jsx'
import VaultPage from './pages/features/VaultPage.jsx'
import TreatmentPlan from './pages/features/TreatmentPlan.jsx'
import LabReportDecoder from './pages/features/LabReportDecoder.jsx'
import AutoExplain from './pages/features/AutoExplain.jsx'
import Maternity from './pages/features/Maternity.jsx'
import Fitness from './pages/features/Fitness.jsx'
import SymptomSimulator from './pages/features/SymptomSimulator.jsx'
import MentalHealth from './pages/features/MentalHealth.jsx'
import FeaturesPage from './pages/FeaturesPage.jsx'

const App = () => {
  const { checkAuth } = useAuthStore()
  useEffect(() => {
    checkAuth()
  }, [checkAuth])
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/select" element={<RestrictedRoute><SelectRole /></RestrictedRoute>} />
        <Route path="/signup/:role" element={<RestrictedRoute><Signup /></RestrictedRoute>} />
        <Route path="/login" element={<RestrictedRoute><Login /></RestrictedRoute>} />
        <Route path="/doctor/dashboard" element={<DoctorOnly><DoctorDashboard /></DoctorOnly>} />
        <Route path="/patient/dashboard" element={<PatientOnly><PatientDashboard /></PatientOnly>} />
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<BookAppointment />} />
        <Route path="/time-slot" element={<TimeSlot />} />
        <Route path="/confirm" element={<ConfirmPage />} />
        <Route path="/track" element={<Reminder />} />
        <Route path="/vault" element={<VaultPage />} />
        <Route path="/treatment" element={<TreatmentPlan />} />
        <Route path="/lab-decoder" element={<LabReportDecoder />} />
        <Route path="/features/auto-explain" element={<AutoExplain />} />
        <Route path="/features/maternity" element={<Maternity />} />
        <Route path="/fitness" element={<Fitness />} />
        <Route path="/symptom-simulator" element={<SymptomSimulator />} />
        <Route path="/mental-health" element={<MentalHealth />} />
        <Route path="/features" element={<FeaturesPage />} />
      </Routes>
    </>
  )
}

export default App
// fixed