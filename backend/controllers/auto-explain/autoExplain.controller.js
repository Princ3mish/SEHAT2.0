import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ImageAnnotatorClient } from '@google-cloud/vision';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads/auto-explain');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = crypto.randomUUID() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, PNG, and JPG files are allowed.'));
    }
  }
});

// Initialize AI clients
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const visionClient = new ImageAnnotatorClient({
  keyFilename: path.join(__dirname, '../../valid-expanse-457304-s5-4799827b2c81.json')
});

// In-memory storage for results (in production, use database)
const resultsStore = new Map();

// Load reference data
const loadReferenceData = () => {
  try {
    const referenceRanges = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/labs/reference_ranges.json'), 'utf8'));
    const explanations = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/labs/explanations.json'), 'utf8'));
    const synonyms = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/labs/synonyms.json'), 'utf8'));
    const units = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/labs/units.json'), 'utf8'));
    const faqs = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/labs/faqs.json'), 'utf8'));

    return { referenceRanges, explanations, synonyms, units, faqs };
  } catch (error) {
    console.error('Error loading reference data:', error);
    throw new Error('Failed to load reference data');
  }
};

// Extract text from PDF
const extractTextFromPDF = async (filePath) => {
  try {
    const data = new Uint8Array(fs.readFileSync(filePath));
    const pdf = await pdfjsLib.getDocument({ data }).promise;

    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(' ');
      fullText += pageText + '\n';
    }

    return fullText;
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    throw new Error('Failed to extract text from PDF');
  }
};

// Extract text from image using Google Vision API
const extractTextFromImage = async (filePath) => {
  try {
    const [result] = await visionClient.textDetection(filePath);
    const detections = result.textAnnotations;

    if (detections && detections.length > 0) {
      return detections[0].description;
    }

    return '';
  } catch (error) {
    console.error('Error extracting text from image:', error);
    throw new Error('Failed to extract text from image');
  }
};

// Parse and structure lab results
const parseLabResults = (text, synonyms) => {
  const lines = text.split('\n').filter(line => line.trim());
  const results = [];

  for (const line of lines) {
    // Look for patterns like "Test Name: Value Unit" or "Test Name Value Unit"
    const patterns = [
      /^(.+?):\s*([\d.]+)\s*(.+)$/,
      /^(.+?)\s+([\d.]+)\s*(.+)$/,
      /^(.+?)\s*([\d.]+)\s*(.+)$/
    ];

    for (const pattern of patterns) {
      const match = line.match(pattern);
      if (match) {
        const [, testName, value, unit] = match;

        // Find canonical test name using synonyms
        let canonicalName = testName.trim();
        for (const [canon, syns] of Object.entries(synonyms.test_synonyms)) {
          if (syns.some(syn => testName.toLowerCase().includes(syn.toLowerCase()))) {
            canonicalName = canon;
            break;
          }
        }

        results.push({
          originalName: testName.trim(),
          canonicalName,
          value: parseFloat(value),
          unit: unit.trim(),
          rawLine: line
        });
        break;
      }
    }
  }

  return results;
};

// Generate AI explanations
const generateExplanations = async (structuredResults, referenceRanges, explanations) => {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `
You are a medical AI assistant. Analyze these lab results and provide explanations:

Lab Results:
${JSON.stringify(structuredResults, null, 2)}

Reference Ranges:
${JSON.stringify(referenceRanges, null, 2)}

Existing Explanations:
${JSON.stringify(explanations, null, 2)}

Please provide:
1. A layman summary of all results
2. Individual explanations for each test with severity assessment
3. Doctor-style summary
4. Overall risk assessment (Low/Medium/High)

Format as JSON with keys: summary, explanations, doctorSummary, riskLevel
`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up the response to extract JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    // Fallback parsing
    return {
      summary: "Analysis completed",
      explanations: {},
      doctorSummary: "Please consult healthcare provider",
      riskLevel: "Unknown"
    };
  } catch (error) {
    console.error('Error generating AI explanations:', error);
    throw new Error('Failed to generate explanations');
  }
};

// Controller functions
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileId = crypto.randomUUID();
    const fileData = {
      id: fileId,
      originalName: req.file.originalname,
      filename: req.file.filename,
      path: req.file.path,
      size: req.file.size,
      mimetype: req.file.mimetype,
      uploadedAt: new Date(),
      status: 'uploaded'
    };

    resultsStore.set(fileId, fileData);

    res.status(200).json({
      message: 'File uploaded successfully',
      fileId,
      file: {
        name: req.file.originalname,
        size: req.file.size,
        type: req.file.mimetype
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Failed to upload file' });
  }
};

export const parseFile = async (req, res) => {
  try {
    const { fileId } = req.params;
    const fileData = resultsStore.get(fileId);

    if (!fileData) {
      return res.status(404).json({ message: 'File not found' });
    }

    let extractedText = '';

    if (fileData.mimetype === 'application/pdf') {
      extractedText = await extractTextFromPDF(fileData.path);
    } else if (fileData.mimetype.startsWith('image/')) {
      extractedText = await extractTextFromImage(fileData.path);
    } else {
      return res.status(400).json({ message: 'Unsupported file type' });
    }

    if (!extractedText || extractedText.trim().length === 0) {
      return res.status(400).json({ message: 'No text could be extracted from the file' });
    }

    // Update file data
    fileData.extractedText = extractedText;
    fileData.status = 'parsed';
    resultsStore.set(fileId, fileData);

    res.status(200).json({
      message: 'File parsed successfully',
      fileId,
      extractedText: extractedText.substring(0, 500) + '...' // Preview
    });
  } catch (error) {
    console.error('Parse error:', error);
    res.status(500).json({ message: error.message || 'Failed to parse file' });
  }
};

export const structureResults = async (req, res) => {
  try {
    const { fileId } = req.params;
    const fileData = resultsStore.get(fileId);

    if (!fileData || !fileData.extractedText) {
      return res.status(404).json({ message: 'Parsed file not found' });
    }

    const { synonyms } = loadReferenceData();
    const parsedResults = parseLabResults(fileData.extractedText, synonyms);

    if (parsedResults.length === 0) {
      return res.status(400).json({ message: 'No lab results could be identified in the text' });
    }

    // Update file data
    fileData.structuredResults = parsedResults;
    fileData.status = 'structured';
    resultsStore.set(fileId, fileData);

    res.status(200).json({
      message: 'Results structured successfully',
      fileId,
      resultsCount: parsedResults.length,
      preview: parsedResults.slice(0, 3)
    });
  } catch (error) {
    console.error('Structure error:', error);
    res.status(500).json({ message: 'Failed to structure results' });
  }
};

export const explainResults = async (req, res) => {
  try {
    const { fileId } = req.params;
    const fileData = resultsStore.get(fileId);

    if (!fileData || !fileData.structuredResults) {
      return res.status(404).json({ message: 'Structured results not found' });
    }

    const { referenceRanges, explanations } = loadReferenceData();
    const aiAnalysis = await generateExplanations(fileData.structuredResults, referenceRanges, explanations);

    // Update file data
    fileData.aiAnalysis = aiAnalysis;
    fileData.status = 'explained';
    resultsStore.set(fileId, fileData);

    res.status(200).json({
      message: 'Results explained successfully',
      fileId,
      analysis: aiAnalysis
    });
  } catch (error) {
    console.error('Explain error:', error);
    res.status(500).json({ message: 'Failed to generate explanations' });
  }
};

export const getResult = async (req, res) => {
  try {
    const { fileId } = req.params;
    const fileData = resultsStore.get(fileId);

    if (!fileData) {
      return res.status(404).json({ message: 'Result not found' });
    }

    const { faqs } = loadReferenceData();

    res.status(200).json({
      fileId,
      file: {
        name: fileData.originalName,
        size: fileData.size,
        type: fileData.mimetype,
        uploadedAt: fileData.uploadedAt
      },
      status: fileData.status,
      structuredResults: fileData.structuredResults || [],
      analysis: fileData.aiAnalysis || null,
      faqs
    });
  } catch (error) {
    console.error('Get result error:', error);
    res.status(500).json({ message: 'Failed to retrieve result' });
  }
};

export const askQuestion = async (req, res) => {
  try {
    const { fileId } = req.params;
    const { question } = req.body;

    if (!question || question.trim().length === 0) {
      return res.status(400).json({ message: 'Question is required' });
    }

    const fileData = resultsStore.get(fileId);
    if (!fileData || !fileData.aiAnalysis) {
      return res.status(404).json({ message: 'Analysis not found' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are a medical AI assistant answering follow-up questions about lab results.

Original Analysis:
${JSON.stringify(fileData.aiAnalysis, null, 2)}

User Question: ${question}

Please provide a helpful, accurate answer based on the lab results and analysis above.
Keep your response focused on the results and avoid giving medical advice.
If the question is outside the scope of the lab results, politely redirect to consulting a healthcare provider.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const answer = response.text();

    res.status(200).json({
      question,
      answer,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Ask question error:', error);
    res.status(500).json({ message: 'Failed to answer question' });
  }
};

export const exportResult = async (req, res) => {
  try {
    const { fileId } = req.params;
    const { format } = req.query;

    const fileData = resultsStore.get(fileId);
    if (!fileData || !fileData.aiAnalysis) {
      return res.status(404).json({ message: 'Analysis not found' });
    }

    if (format === 'json') {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename="lab-analysis-${fileId}.json"`);
      res.json({
        fileId,
        analysis: fileData.aiAnalysis,
        structuredResults: fileData.structuredResults,
        exportedAt: new Date()
      });
    } else {
      // Generate simple text report
      const report = `
LAB REPORT ANALYSIS
==================

${fileData.aiAnalysis.doctorSummary}

SUMMARY:
${fileData.aiAnalysis.summary}

RISK LEVEL: ${fileData.aiAnalysis.riskLevel}

Generated on: ${new Date().toLocaleString()}
      `.trim();

      res.setHeader('Content-Type', 'text/plain');
      res.setHeader('Content-Disposition', `attachment; filename="lab-analysis-${fileId}.txt"`);
      res.send(report);
    }
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ message: 'Failed to export result' });
  }
};

export const deleteResult = async (req, res) => {
  try {
    const { fileId } = req.params;
    const fileData = resultsStore.get(fileId);

    if (!fileData) {
      return res.status(404).json({ message: 'Result not found' });
    }

    // Delete file from disk
    if (fs.existsSync(fileData.path)) {
      fs.unlinkSync(fileData.path);
    }

    // Remove from store
    resultsStore.delete(fileId);

    res.status(200).json({ message: 'Result deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: 'Failed to delete result' });
  }
};

export { upload };