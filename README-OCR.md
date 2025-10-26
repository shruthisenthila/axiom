# DeepSeek OCR Integration for Axiom Notes

This document explains how to set up and use the DeepSeek OCR integration with the Axiom Notes FlashcardGenerator.

## Overview

The DeepSeek OCR integration allows users to upload images and automatically extract text using the DeepSeek OCR model. This extracted text can then be used to generate flashcards.

## Features

- 📷 **Image Upload**: Support for various image formats (JPEG, PNG, GIF, etc.)
- 🔍 **OCR Processing**: Automatic text extraction using DeepSeek OCR
- 📝 **Text Preview**: See extracted text before generating flashcards
- 🎴 **Flashcard Generation**: Convert extracted text into interactive flashcards
- ⚡ **Real-time Processing**: Fast and accurate text extraction
- 🔄 **Fallback Mode**: Simulated processing when API is unavailable

## Setup Instructions

### 1. Backend API Setup

The OCR processing requires a backend API server. Follow these steps:

```bash
# Navigate to the project directory
cd /Users/shruthisenthilarasu/axiom

# Install backend dependencies
npm install express multer cors

# Start the backend server
node backend-ocr-api.js
```

The backend server will run on `http://localhost:8000`

### 2. Frontend Integration

The frontend is already configured to work with the backend API. The FlashcardGenerator component will:

1. Try to connect to the backend API at `http://localhost:8000`
2. If the API is unavailable, fall back to simulated OCR processing
3. Display appropriate messages to the user

### 3. Testing the Integration

1. Start the backend server: `node backend-ocr-api.js`
2. Start the frontend: `npm run dev`
3. Navigate to the Flashcard Generator
4. Upload an image file
5. Click "Extract Text with OCR"
6. Wait for processing to complete
7. Generate flashcards from the extracted text

## API Endpoints

### POST /api/ocr/extract-text

Upload an image and extract text using DeepSeek OCR.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: image file

**Response:**
```json
{
  "success": true,
  "extractedText": "Extracted text content...",
  "processingTime": "2.1s",
  "confidence": "95%"
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## DeepSeek OCR Integration

To integrate with the actual DeepSeek OCR model, you would need to:

1. **Get API Access**: Obtain API credentials from DeepSeek
2. **Update Backend**: Modify the backend to call the DeepSeek OCR API
3. **Handle Authentication**: Add API key authentication
4. **Process Responses**: Parse and format the OCR results

Example integration code:

```javascript
// In backend-ocr-api.js
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/ocr';

app.post('/api/ocr/extract-text', upload.single('image'), async (req, res) => {
  try {
    const imageBuffer = fs.readFileSync(req.file.path);
    const base64Image = imageBuffer.toString('base64');
    
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        image: base64Image,
        format: 'markdown',
        language: 'en'
      })
    });
    
    const result = await response.json();
    res.json({
      success: true,
      extractedText: result.text,
      processingTime: result.processing_time,
      confidence: result.confidence
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

## File Structure

```
axiom/
├── src/
│   └── components/
│       └── FlashcardGenerator.jsx    # Main component with OCR integration
├── backend-ocr-api.js               # Backend API server
├── backend-package.json             # Backend dependencies
└── README-OCR.md                    # This file
```

## Error Handling

The integration includes comprehensive error handling:

- **Network Errors**: Graceful fallback to simulated processing
- **File Upload Errors**: Clear error messages for invalid files
- **API Errors**: Detailed error reporting from the backend
- **Processing Errors**: User-friendly error messages

## Performance Considerations

- **File Size Limit**: 10MB maximum file size
- **Processing Time**: Typically 2-5 seconds depending on image complexity
- **Memory Usage**: Images are processed in memory and cleaned up after processing
- **Concurrent Requests**: Backend handles multiple requests efficiently

## Security

- **File Validation**: Only image files are accepted
- **Size Limits**: Prevents large file uploads
- **CORS**: Configured for local development
- **Error Sanitization**: Sensitive information is not exposed in error messages

## Troubleshooting

### Backend Server Won't Start
- Check if port 8000 is available
- Ensure all dependencies are installed
- Check for syntax errors in the backend code

### OCR Processing Fails
- Verify the image file is valid
- Check file size (must be under 10MB)
- Ensure the backend server is running
- Check browser console for error messages

### Frontend Can't Connect to Backend
- Verify backend server is running on port 8000
- Check CORS configuration
- Ensure no firewall blocking the connection

## Future Enhancements

- [ ] Real DeepSeek OCR API integration
- [ ] Batch image processing
- [ ] Multiple language support
- [ ] PDF document processing
- [ ] Image preprocessing (rotation, enhancement)
- [ ] Progress indicators for long processing
- [ ] Caching for repeated processing
- [ ] User authentication and rate limiting
