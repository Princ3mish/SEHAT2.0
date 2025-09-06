import express from "express";
import protectRoute from "../middlewares/protectRoute.js";
import {
  uploadFile,
  parseFile,
  structureResults,
  explainResults,
  getResult,
  askQuestion,
  exportResult,
  deleteResult,
  upload
} from "../controllers/auto-explain/autoExplain.controller.js";

const router = express.Router();

// All routes require authentication
router.use(protectRoute);

// File upload
router.post("/upload", upload.single('file'), uploadFile);

// Processing pipeline
router.post("/parse/:fileId", parseFile);
router.post("/structure/:fileId", structureResults);
router.post("/explain/:fileId", explainResults);

// Results and interactions
router.get("/result/:fileId", getResult);
router.post("/ask/:fileId", askQuestion);
router.get("/export/:fileId", exportResult);
router.delete("/result/:fileId", deleteResult);

export default router;