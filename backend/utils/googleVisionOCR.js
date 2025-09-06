import vision from '@google-cloud/vision';
import fs from 'fs';
import path from 'path';

// Initialize Google Cloud Vision client lazily
let client = null;
let clientInitialized = false;

const initializeClient = () => {
  if (clientInitialized) return client;
  
  try {
    console.log('Initializing Google Cloud Vision client with hardcoded credentials...');
    
    // Hardcoded credentials for testing
    const credentials = {
      type: "service_account",
      project_id: "valid-expanse-457304-s5",
      private_key_id: "4799827b2c81c52af7d85b035e4f0354a8b675bb",
      private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQDOZVyVtR9Cdz9G\nh40UziwgeMDiu0uPfepe2tE0G/egCDqu5e4LV6bfPa9o7x1pVvocCzklIS5nP9jA\nONNJe8wRZ+k1ot76jjpl19BKmKhliCH5zMFoOlbQWsJ2kBtTg8h9w06nruqdvPD0\nzc6UNJXeI/l1ff32TiCxsNSoIrhnz/oSXgcRTaOlZKJj4RdlLD9H9Fm2w0iwS9BC\nRjZcekVvzwtgW9NIok81FzOPf7wTUPQwu4uYvJa/HpAjq77jJRTJIBZTCkiqddDb\nlr+sGDVP6kHQ9CMh+rO1ddm7mVCFAxES23i2KwHdpU8D1ARZ/Q5zBJFCxxv8UXYJ\nns802FDBAgMBAAECggEAV8tzIjV82hOKhXBkmVyIFbn35ppgLmYT24x94Aojf93w\nRHSHGSkMUTrWki7glm4KjwJRKROfvwjAJSgm7EOuTxsh7xBchD0a5zZxokGkpCfP\nuAgan0Dtq8xnmvJ6xUAx+RkqrJZxs25rGt8uyAlEVM19sDZLYMnkC2HaW7kFMxbX\nukuac5E7PMeRH6GQt8qhGA+zAqv6thMO6LL7yn2vowYQ41Wu6rsvsn6UsYgwsp/y\n2EgQP8U7HxoM2qKwbd+kkYCb4YccOklTTU+x+W74JR0f25qhsG1Hfl2wkpu3dr2C\nwZ2TH5qOZhTmlm2/BD0c5FcNWVERPPF1LIhi8ohXjwKBgQDsNkmKj83UIhDIhciF\nX6YY9nYplvTcPkTZOqUWRxY250XWJPmfRNv0J+SL8ms40tfgiOS5KIoclN0tvQzS\nJo8H1HP8B08nYIbjrCkjaXnRKP3BsfQXqiTfeijMpw+FPLLicKwxnSmbLj/wzXEM\nuGHsHHu8vxuzn8Yooq2DNGbrawKBgQDfr6ZDxYHSz0JeEI9CBTMNsAxEZ/nUCxZo\nCKnZa5xNOoPa4+RAQH35xPmwzzKVxDv/AWXDzCWmRc/mnv2OKPfdPUfoYCd0kOrs\nAQWQYqipZolszELab0zIPL20WwnQZwRUkUaSqJur5E0fjbgAsMLrHcUkfsMSY80x\nsm5etoDLgwKBgQCgN2JCXa/ahxCjMjsEXBApNmKHayDCkmnYffKj3auvqcawrXuz\nD92xCa33ToJzlG9gmPmqrVigckhjUat0jzrMsMnK1JpXtx1HJ+rvXgeGWytjSfSq\naHmCKzWpOldIpBchiBMDw/oIi6JLDs3zNs0UfW1gZK/BcknSHiVarRxx6QKBgQCl\nlL+uEUlNxPCq8vUo+PJW4ofiJ1mvFloKvscEU/1KydMLOIEg8tyOBLqUoHwgkzea\nR+2N59PC5pDEddLZ5ge9NPzCzlLGnfPYqdT1kaKqa2W1LOscCSG8ZAJFvNJh+7Af\n7b5hGADMWF6iyeR4VmCjbNEfd9ptBYXCkQPUhqKGgwKBgQDpf8mJJbKhAmW02Y8R\n9XrfZVUy93Vk9mffWXkl7TWHqXeSIlCYz9AXfm3457d3PpzEx/ZSIHdzMM7BnoVg\ns0N5m8/XsYijj0SBKWhHPEF/ecUH8UVVL6zPuIU2RSEfXrqpkBX06CymwmqO9FOb\nTWBeFyussEJ23GSblgRbp4EfdQ==\n-----END PRIVATE KEY-----\n",
      client_email: "saahas@valid-expanse-457304-s5.iam.gserviceaccount.com",
      client_id: "108453927309252275477",
      auth_uri: "https://accounts.google.com/o/oauth2/auth",
      token_uri: "https://oauth2.googleapis.com/token",
      auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
      client_x509_cert_url: "https://www.googleapis.com/robot/v1/metadata/x509/saahas%40valid-expanse-457304-s5.iam.gserviceaccount.com",
      universe_domain: "googleapis.com"
    };

    client = new vision.ImageAnnotatorClient({
      projectId: credentials.project_id,
      credentials: {
        client_email: credentials.client_email,
        private_key: credentials.private_key,
      },
    });
    
    console.log('Google Cloud Vision client initialized successfully with hardcoded credentials');
  } catch (error) {
    console.error('Failed to initialize Google Cloud Vision client:', error);
    client = null;
  }
  
  clientInitialized = true;
  return client;
};

export const extractTextFromPDF = async (filePath) => {
  try {
    const visionClient = initializeClient();
    if (!visionClient) {
      throw new Error('Google Cloud Vision client not initialized. Please check your credentials.');
    }

    // For now, provide fallback message for PDFs since they need image conversion
    throw new Error('PDF OCR requires image conversion. Please copy and paste the text content from your PDF lab report into the text area.');
    
  } catch (error) {
    console.error('Error in Google Cloud Vision OCR:', error);
    throw new Error(`OCR processing failed: ${error.message}`);
  }
};

export const extractTextFromImage = async (filePath) => {
  try {
    const visionClient = initializeClient();
    if (!visionClient) {
      throw new Error('Google Cloud Vision client not initialized. Please check your credentials.');
    }

    // Read the image file
    const imageBuffer = fs.readFileSync(filePath);
    
    // Prepare the request for Google Cloud Vision
    const request = {
      image: {
        content: imageBuffer,
      },
      features: [
        {
          type: 'TEXT_DETECTION',
          maxResults: 1,
        },
      ],
    };

    // Perform OCR on the image
    const [result] = await visionClient.annotateImage(request);
    const textAnnotations = result.textAnnotations;
    
    if (!textAnnotations || textAnnotations.length === 0) {
      throw new Error('No text could be extracted from the image file.');
    }

    const extractedText = textAnnotations[0].description;
    console.log('OCR Text extracted from image successfully:', extractedText.substring(0, 100) + '...');
    return extractedText;
    
  } catch (error) {
    console.error('Error in Google Cloud Vision OCR for image:', error);
    throw new Error(`Image OCR processing failed: ${error.message}`);
  }
};
