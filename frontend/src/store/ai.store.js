import axios from "axios";
import { create } from "zustand";

axios.defaults.withCredentials = true;

export const useAiStore = create((set) => ({
  loading: false,
  err: null,
  response:null,
  therapistResponse:null,
  treatmentPlan: null,
  labReportAnalysis: null,

  fetchSymptom:async(prompt)=>{
    try {
        set({loading:true})
        const res=await axios.post("/api/ai/symptom",{prompt})
        set({response:res.data.response})
    } 
    catch (error) {
        set({err:error.response?.data?.message || "Login failed"})
        throw error
    }
    finally{
        set({loading:false})
    }
  },

  clearResponse: () => set({ response: null, err: null }),

  fetchTherapistResponse: async (prompt) => {
    try {
      set({ loading: true });
      const res = await axios.post("/api/ai/therapist", {
        prompt,
      });
      set({ therapistResponse: res.data.response });
    } catch (error) {
      set({ err: error.response?.data?.message || "Login failed" });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  clearTherapistResponse: () => set({ therapistResponse: null, err: null }),

  generateTreatmentPlan: async (symptoms, diagnosis, userHistory) => {
    try {
      set({ loading: true });
      const res = await axios.post("/api/ai/treatmentPlan", {
        symptoms,
        diagnosis,
        userHistory,
      });
      set({ treatmentPlan: res.data.response });
    } catch (error) {
      set({ err: error.response?.data?.message || "Treatment plan generation failed" });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  clearTreatmentPlan: () => set({ treatmentPlan: null, err: null }),

  analyzeLabReport: async (reportText) => {
    try {
      set({ loading: true });
      const res = await axios.post("/api/ai/labReport", {
        reportText,
      });
      set({ labReportAnalysis: res.data.analysis });
    } catch (error) {
      set({ err: error.response?.data?.message || "Lab report analysis failed" });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  clearLabReportAnalysis: () => set({ labReportAnalysis: null, err: null }),

  uploadAndAnalyzeLabReport: async (file) => {
    try {
      set({ loading: true });
      const formData = new FormData();
      formData.append('labReport', file);
      
      const res = await axios.post("/api/ai/labReport/upload", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      set({ labReportAnalysis: res.data.analysis });
      return res.data.extractedText;
    } catch (error) {
      set({ err: error.response?.data?.message || "File upload and analysis failed" });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
}));
