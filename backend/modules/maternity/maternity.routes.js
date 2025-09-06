import express from 'express';
import {
  startPregnancy,
  getPregnancyTimeline,
  logBabyGrowth,
  getBabyGrowth,
  logVaccination,
  getVaccinations,
  logAppointment,
  getAppointments,
  getAIAdvice,
  getSummary
} from './maternity.controller.js';

const router = express.Router();

// Pregnancy tracking routes
router.post('/pregnancy/start', startPregnancy);
router.get('/pregnancy/timeline/:pregnancyId', getPregnancyTimeline);

// Baby growth tracking routes
router.post('/baby/growth/:pregnancyId', logBabyGrowth);
router.get('/baby/growth/:pregnancyId', getBabyGrowth);

// Vaccination tracking routes
router.post('/vaccinations/:pregnancyId', logVaccination);
router.get('/vaccinations/:pregnancyId', getVaccinations);

// Appointment tracking routes
router.post('/appointments/:pregnancyId', logAppointment);
router.get('/appointments/:pregnancyId', getAppointments);

// AI advice routes
router.post('/ai/advice/:pregnancyId', getAIAdvice);

// Summary routes
router.get('/summary/:pregnancyId', getSummary);

export default router;