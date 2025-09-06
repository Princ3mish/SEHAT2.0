import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const treatmentPlan = async (symptoms, diagnosis, userHistory = "") => {
  const model = genAI.getGenerativeModel({ model: "models/gemini-2.0-flash" });
  const prompt = `You are an advanced AI medical assistant specializing in creating personalized treatment plans. Based on the patient's symptoms and diagnosis, create a comprehensive recovery roadmap.

**Patient Information:**
Symptoms: "${symptoms}"
Diagnosis: "${diagnosis}"
Medical History: "${userHistory || 'Not provided'}"

**Create a detailed treatment plan with the following structure:**

**🎯 Treatment Overview**
Brief summary of the condition and treatment approach

**💊 Medication Schedule**
• Morning: [specific medications with timing]
• Afternoon: [specific medications with timing]  
• Evening: [specific medications with timing]
• Before bed: [specific medications with timing]

**🥗 Dietary Recommendations**
• Foods to include: [specific foods that help recovery]
• Foods to avoid: [foods that may worsen condition]
• Meal timing: [optimal eating schedule]
• Hydration: [water intake recommendations]

**🏃‍♂️ Physical Activity Plan**
• Week 1-2: [gentle activities and restrictions]
• Week 3-4: [moderate activities as condition improves]
• Long-term: [maintenance exercise routine]
• Activities to avoid: [specific restrictions]

**😴 Rest & Recovery**
• Sleep schedule: [optimal sleep timing and duration]
• Rest periods: [when to take breaks during day]
• Stress management: [relaxation techniques]

**📅 Follow-up Schedule**
• Week 1: [what to monitor and when to check-in]
• Week 2-4: [progress milestones]
• Monthly: [long-term monitoring]

**⚠️ Warning Signs**
Watch for these symptoms and seek immediate medical attention:
• [specific red flags for this condition]

**📝 Daily Reminders**
• Morning routine checklist
• Evening routine checklist
• Weekly progress tracking

**Important:** This is an AI-generated treatment plan for informational purposes. Always consult with healthcare professionals before starting any treatment regimen.

Keep the response well-formatted, practical, and under 2000 characters for optimal readability.`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  let text = response.text().trim();

  // Ensure response is within reasonable length
  if (text.length > 2000) text = text.slice(0, 2000) + "...";

  console.log("Treatment plan generated:", text.substring(0, 100) + "...");
  return text;
};
