import { gemini } from "../utils/gemini.js";
import { treatmentPlan } from "../utils/treatmentPlan.js"
import { labReportAnalyzer } from "../utils/labReportAnalyzer.js"
import { upload, extractTextFromFile } from "../utils/ocrProcessor.js";
import User from "../models/user.model.js"

export const recommendDoctor = async (req, res) => {
  try {
    const { description } = req.body;

    if (!description) {
      return res.status(400).json({ message: "Please provide description" });
    }

    const specialization = await gemini(description);
    console.log("Specialization received from Gemini:", specialization);

    const doctor = await User.findOne({
      role: "doctor",
      specialization,
    }).sort({ rating: -1 });

    if (!doctor) {
      return res
        .status(404)
        .json({ message: "No doctor available for this specialization" });
    }

    return res
      .status(200)
      .json({ message: "Doctor recommended successfully", doctor });
  } catch (error) {
    console.error("Error in recommendDoctor:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};



export const generateTreatmentPlan=async(req,res)=>{
  try {
    const {symptoms, diagnosis, userHistory}=req.body
    if(!symptoms || !diagnosis){
      return res.status(400).json({message:"Please provide symptoms and diagnosis"})
    }
    const response=await treatmentPlan(symptoms, diagnosis, userHistory)
    console.log("Treatment Plan Generated:", response.substring(0, 100) + "...");
    return res.status(200).json({message:"Treatment Plan Generated Successfully",response})
  } 
  catch (error) {
    console.error("Error in generateTreatmentPlan:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

export const analyzeLabReportController = async (req, res) => {
  try {
    const { reportText } = req.body;
    
    if (!reportText || reportText.trim().length === 0) {
      return res.status(400).json({ message: "Please provide lab report text" });
    }

    const analysis = await labReportAnalyzer(reportText);
    console.log("Lab Report Analysis Generated:", analysis.substring(0, 100) + "...");
    
    return res.status(200).json({ 
      message: "Lab Report Analysis Generated Successfully", 
      analysis 
    });
  } catch (error) {
    console.error("Error in analyzeLabReportController:", error);
    return res.status(500).json({ message: "Failed to analyze lab report. Please try again." });
  }
}

export const uploadAndAnalyzeLabReport = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a file" });
    }

    const extractedText = await extractTextFromFile(req.file.path, req.file.mimetype);
    
    if (!extractedText || extractedText.trim().length === 0) {
      return res.status(400).json({ message: "No text could be extracted from the file" });
    }

    const analysis = await labReportAnalyzer(extractedText);
    console.log("Lab Report Analysis from File Generated:", analysis.substring(0, 100) + "...");
    
    return res.status(200).json({ 
      message: "Lab Report Analysis Generated Successfully", 
      analysis,
      extractedText 
    });
  } catch (error) {
    console.error("Error in uploadAndAnalyzeLabReport:", error);
    return res.status(500).json({ message: "Failed to process and analyze lab report file. Please try again." });
  }
}


