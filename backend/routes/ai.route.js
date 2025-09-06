import express from "express";
import protectRoute from "../middlewares/protectRoute.js";
import { recommendDoctor, generateTreatmentPlan, analyzeLabReportController, uploadAndAnalyzeLabReport } from "../controllers/ai.controller.js";
import { upload } from "../utils/ocrProcessor.js";

const router = express.Router();

router.post("/recommendDoctor", protectRoute, recommendDoctor);
router.post("/treatmentPlan", protectRoute, generateTreatmentPlan);
router.post("/labReport", protectRoute, analyzeLabReportController);
router.post("/labReport/upload", protectRoute, upload.single('labReport'), uploadAndAnalyzeLabReport);

export default router;