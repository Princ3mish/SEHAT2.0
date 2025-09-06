import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || process.env.MATERNITY_GEMINI_API_KEY);

// In-memory storage for maternity records (in production, use database)
const maternityStore = new Map();

// Load reference data
const loadMaternityData = () => {
  try {
    const timeline = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/maternity/timeline.json'), 'utf8'));
    const growthCharts = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/maternity/growth_charts.json'), 'utf8'));
    const vaccinationSchedule = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/maternity/vaccination_schedule.json'), 'utf8'));

    return { timeline, growthCharts, vaccinationSchedule };
  } catch (error) {
    console.error('Error loading maternity data:', error);
    throw new Error('Failed to load maternity reference data');
  }
};

// Calculate percentile for growth measurements
const calculatePercentile = (measurement, ageInMonths, gender, type, growthCharts) => {
  try {
    const genderData = growthCharts[type][gender];
    let ageGroup = null;

    // Find appropriate age group
    for (const [range, data] of Object.entries(genderData)) {
      const [min, max] = range.split('-').map(Number);
      if (ageInMonths >= min && ageInMonths <= max) {
        ageGroup = data;
        break;
      }
    }

    if (!ageGroup) return null;

    const ageIndex = ageGroup.months.indexOf(ageInMonths);
    if (ageIndex === -1) return null;

    // Calculate percentile based on measurement
    const percentiles = ageGroup.percentiles;
    const values = {
      '5th': percentiles['5th'][ageIndex],
      '50th': percentiles['50th'][ageIndex],
      '95th': percentiles['95th'][ageIndex]
    };

    if (measurement <= values['5th']) return 5;
    if (measurement >= values['95th']) return 95;
    if (measurement <= values['50th']) {
      // Interpolate between 5th and 50th
      return 5 + ((measurement - values['5th']) / (values['50th'] - values['5th'])) * 45;
    } else {
      // Interpolate between 50th and 95th
      return 50 + ((measurement - values['50th']) / (values['95th'] - values['50th'])) * 45;
    }
  } catch (error) {
    console.error('Error calculating percentile:', error);
    return null;
  }
};

// Generate AI advice using Gemini
const generateAIAdvice = async (context, prompt) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const fullPrompt = `
You are a compassionate and knowledgeable pregnancy and childcare AI assistant. Provide helpful, evidence-based advice while always emphasizing that this is not a substitute for professional medical advice.

Context: ${JSON.stringify(context, null, 2)}

User Query: ${prompt}

Guidelines:
- Always include a disclaimer about consulting healthcare professionals
- Provide practical, actionable advice
- Use simple, encouraging language
- Focus on safety and well-being
- If the query involves medical emergencies, strongly recommend immediate professional help
- Keep responses concise but comprehensive
- Include relevant tips and precautions

Response format: Provide clear, structured advice with bullet points where appropriate.
`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const advice = response.text();

    return {
      advice,
      generatedAt: new Date(),
      disclaimer: "This is for informational purposes only and not a substitute for professional medical advice. Please consult your healthcare provider for personalized guidance."
    };
  } catch (error) {
    console.error('Error generating AI advice:', error);
    throw new Error('Failed to generate advice');
  }
};

// Controller functions
export const startPregnancy = async (req, res) => {
  try {
    const { startDate, estimatedDueDate, userId } = req.body;

    if (!startDate || !estimatedDueDate) {
      return res.status(400).json({ message: 'Start date and estimated due date are required' });
    }

    const pregnancyId = crypto.randomUUID();
    const pregnancyData = {
      id: pregnancyId,
      userId: userId || 'anonymous',
      startDate: new Date(startDate),
      estimatedDueDate: new Date(estimatedDueDate),
      currentWeek: Math.floor((new Date() - new Date(startDate)) / (7 * 24 * 60 * 60 * 1000)),
      status: 'active',
      createdAt: new Date(),
      milestones: [],
      appointments: [],
      notes: []
    };

    maternityStore.set(pregnancyId, pregnancyData);

    res.status(201).json({
      message: 'Pregnancy tracking started successfully',
      pregnancyId,
      pregnancy: pregnancyData
    });
  } catch (error) {
    console.error('Error starting pregnancy:', error);
    res.status(500).json({ message: 'Failed to start pregnancy tracking' });
  }
};

export const getPregnancyTimeline = async (req, res) => {
  try {
    const { pregnancyId } = req.params;

    if (!pregnancyId) {
      return res.status(400).json({ message: 'Pregnancy ID is required' });
    }

    const pregnancy = maternityStore.get(pregnancyId);
    if (!pregnancy) {
      return res.status(404).json({ message: 'Pregnancy record not found' });
    }

    const { timeline } = loadMaternityData();

    // Calculate current week
    const currentWeek = Math.floor((new Date() - pregnancy.startDate) / (7 * 24 * 60 * 60 * 1000));

    res.status(200).json({
      pregnancyId,
      currentWeek,
      timeline,
      pregnancy: {
        startDate: pregnancy.startDate,
        estimatedDueDate: pregnancy.estimatedDueDate,
        status: pregnancy.status
      }
    });
  } catch (error) {
    console.error('Error getting pregnancy timeline:', error);
    res.status(500).json({ message: 'Failed to retrieve pregnancy timeline' });
  }
};

export const logBabyGrowth = async (req, res) => {
  try {
    const { pregnancyId } = req.params;
    const { height, weight, headCircumference, ageInMonths, gender, date } = req.body;

    if (!pregnancyId || !ageInMonths || !gender) {
      return res.status(400).json({ message: 'Pregnancy ID, age in months, and gender are required' });
    }

    const pregnancy = maternityStore.get(pregnancyId);
    if (!pregnancy) {
      return res.status(404).json({ message: 'Pregnancy record not found' });
    }

    const { growthCharts } = loadMaternityData();

    // Calculate percentiles
    const percentiles = {};
    if (height) {
      percentiles.height = calculatePercentile(height, ageInMonths, gender, 'height', growthCharts);
    }
    if (weight) {
      percentiles.weight = calculatePercentile(weight, ageInMonths, gender, 'weight', growthCharts);
    }
    if (headCircumference) {
      percentiles.headCircumference = calculatePercentile(headCircumference, ageInMonths, gender, 'headCircumference', growthCharts);
    }

    const growthEntry = {
      id: crypto.randomUUID(),
      date: date ? new Date(date) : new Date(),
      ageInMonths,
      measurements: {
        height,
        weight,
        headCircumference
      },
      percentiles,
      gender
    };

    if (!pregnancy.growthHistory) {
      pregnancy.growthHistory = [];
    }
    pregnancy.growthHistory.push(growthEntry);
    maternityStore.set(pregnancyId, pregnancy);

    res.status(201).json({
      message: 'Growth measurement logged successfully',
      growthEntry,
      percentiles
    });
  } catch (error) {
    console.error('Error logging baby growth:', error);
    res.status(500).json({ message: 'Failed to log growth measurement' });
  }
};

export const getBabyGrowth = async (req, res) => {
  try {
    const { pregnancyId } = req.params;

    const pregnancy = maternityStore.get(pregnancyId);
    if (!pregnancy) {
      return res.status(404).json({ message: 'Pregnancy record not found' });
    }

    const { growthCharts } = loadMaternityData();

    res.status(200).json({
      pregnancyId,
      growthHistory: pregnancy.growthHistory || [],
      growthCharts,
      units: growthCharts.units
    });
  } catch (error) {
    console.error('Error getting baby growth:', error);
    res.status(500).json({ message: 'Failed to retrieve growth history' });
  }
};

export const logVaccination = async (req, res) => {
  try {
    const { pregnancyId } = req.params;
    const { vaccineName, doseNumber, date, completed } = req.body;

    const pregnancy = maternityStore.get(pregnancyId);
    if (!pregnancy) {
      return res.status(404).json({ message: 'Pregnancy record not found' });
    }

    const vaccinationEntry = {
      id: crypto.randomUUID(),
      vaccineName,
      doseNumber,
      date: new Date(date),
      completed: completed || true,
      loggedAt: new Date()
    };

    if (!pregnancy.vaccinations) {
      pregnancy.vaccinations = [];
    }
    pregnancy.vaccinations.push(vaccinationEntry);
    maternityStore.set(pregnancyId, pregnancy);

    res.status(201).json({
      message: 'Vaccination logged successfully',
      vaccinationEntry
    });
  } catch (error) {
    console.error('Error logging vaccination:', error);
    res.status(500).json({ message: 'Failed to log vaccination' });
  }
};

export const getVaccinations = async (req, res) => {
  try {
    const { pregnancyId } = req.params;

    const pregnancy = maternityStore.get(pregnancyId);
    if (!pregnancy) {
      return res.status(404).json({ message: 'Pregnancy record not found' });
    }

    const { vaccinationSchedule } = loadMaternityData();

    res.status(200).json({
      pregnancyId,
      vaccinations: pregnancy.vaccinations || [],
      schedule: vaccinationSchedule.schedule,
      guidelines: vaccinationSchedule.guidelines
    });
  } catch (error) {
    console.error('Error getting vaccinations:', error);
    res.status(500).json({ message: 'Failed to retrieve vaccination records' });
  }
};

export const logAppointment = async (req, res) => {
  try {
    const { pregnancyId } = req.params;
    const { date, type, notes, doctorName } = req.body;

    const pregnancy = maternityStore.get(pregnancyId);
    if (!pregnancy) {
      return res.status(404).json({ message: 'Pregnancy record not found' });
    }

    const appointmentEntry = {
      id: crypto.randomUUID(),
      date: new Date(date),
      type: type || 'Regular Checkup',
      notes,
      doctorName,
      loggedAt: new Date()
    };

    if (!pregnancy.appointments) {
      pregnancy.appointments = [];
    }
    pregnancy.appointments.push(appointmentEntry);
    maternityStore.set(pregnancyId, pregnancy);

    res.status(201).json({
      message: 'Appointment logged successfully',
      appointmentEntry
    });
  } catch (error) {
    console.error('Error logging appointment:', error);
    res.status(500).json({ message: 'Failed to log appointment' });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const { pregnancyId } = req.params;

    const pregnancy = maternityStore.get(pregnancyId);
    if (!pregnancy) {
      return res.status(404).json({ message: 'Pregnancy record not found' });
    }

    res.status(200).json({
      pregnancyId,
      appointments: pregnancy.appointments || []
    });
  } catch (error) {
    console.error('Error getting appointments:', error);
    res.status(500).json({ message: 'Failed to retrieve appointments' });
  }
};

export const getAIAdvice = async (req, res) => {
  try {
    const { pregnancyId } = req.params;
    const { question, context } = req.body;

    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    const pregnancy = maternityStore.get(pregnancyId);
    const contextData = {
      pregnancy: pregnancy ? {
        currentWeek: Math.floor((new Date() - pregnancy.startDate) / (7 * 24 * 60 * 60 * 1000)),
        estimatedDueDate: pregnancy.estimatedDueDate,
        status: pregnancy.status
      } : null,
      userContext: context || {},
      lastGrowthEntry: pregnancy?.growthHistory?.[pregnancy.growthHistory.length - 1] || null
    };

    const aiResponse = await generateAIAdvice(contextData, question);

    res.status(200).json({
      question,
      response: aiResponse
    });
  } catch (error) {
    console.error('Error getting AI advice:', error);
    res.status(500).json({ message: 'Failed to generate AI advice' });
  }
};

export const getSummary = async (req, res) => {
  try {
    const { pregnancyId } = req.params;

    const pregnancy = maternityStore.get(pregnancyId);
    if (!pregnancy) {
      return res.status(404).json({ message: 'Pregnancy record not found' });
    }

    const currentWeek = Math.floor((new Date() - pregnancy.startDate) / (7 * 24 * 60 * 60 * 1000));

    res.status(200).json({
      pregnancyId,
      summary: {
        startDate: pregnancy.startDate,
        estimatedDueDate: pregnancy.estimatedDueDate,
        currentWeek,
        status: pregnancy.status,
        totalAppointments: pregnancy.appointments?.length || 0,
        totalGrowthEntries: pregnancy.growthHistory?.length || 0,
        totalVaccinations: pregnancy.vaccinations?.length || 0,
        totalNotes: pregnancy.notes?.length || 0
      },
      recentActivity: {
        lastAppointment: pregnancy.appointments?.[pregnancy.appointments.length - 1] || null,
        lastGrowthEntry: pregnancy.growthHistory?.[pregnancy.growthHistory.length - 1] || null,
        lastVaccination: pregnancy.vaccinations?.[pregnancy.vaccinations.length - 1] || null
      }
    });
  } catch (error) {
    console.error('Error getting summary:', error);
    res.status(500).json({ message: 'Failed to retrieve summary' });
  }
};