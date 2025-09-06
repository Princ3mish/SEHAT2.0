import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { extractTextFromPDF, extractTextFromImage } from './googleVisionOCR.js';

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  // Accept images and PDFs
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only images, PDFs, and text files are allowed.'), false);
  }
};

export const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: fileFilter
});

// Extract text from uploaded files
export const extractTextFromFile = async (filePath, mimetype) => {
  try {
    let extractedText = '';

    if (mimetype === 'text/plain') {
      // Handle plain text files
      extractedText = fs.readFileSync(filePath, 'utf8');
    } else if (mimetype === 'application/pdf') {
      // Handle PDF files with Google Cloud Vision OCR
      try {
        extractedText = await extractTextFromPDF(filePath);
      } catch (error) {
        extractedText = 'PDF OCR processing is currently unavailable. Please copy and paste the text content from your PDF lab report into the text area below.';
      }
    } else if (mimetype.startsWith('image/')) {
      // Handle image files with Google Cloud Vision OCR
      try {
        extractedText = await extractTextFromImage(filePath);
      } catch (error) {
        extractedText = 'Image OCR processing is currently unavailable. Please copy and paste the text content from your image lab report into the text area below.';
      }
    } else {
      throw new Error('Unsupported file type. Please upload PDF, text files, or images.');
    }

    // Clean up the uploaded file
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return extractedText;
  } catch (error) {
    console.error('Error extracting text from file:', error);
    // Clean up the uploaded file in case of error
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    throw new Error(error.message || 'Failed to process the uploaded file');
  }
};
