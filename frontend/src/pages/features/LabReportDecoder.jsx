import React, { useState, useRef } from 'react'
import { useAiStore } from '../../store/ai.store.js'
import Spinner from '../../components/Spinner.jsx'

const LabReportDecoder = () => {
  const { loading, err, labReportAnalysis, analyzeLabReport, clearLabReportAnalysis, uploadAndAnalyzeLabReport } = useAiStore()
  const [reportText, setReportText] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  const handleAnalyze = async () => {
    if (!reportText.trim()) {
      alert('Please provide lab report text or upload a file')
      return
    }

    try {
      await analyzeLabReport(reportText)
    } catch (error) {
      console.error('Error analyzing lab report:', error)
    }
  }

  const handleClear = () => {
    clearLabReportAnalysis()
    setReportText('')
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = async (file) => {
    try {
      // For text files, read directly
      if (file.type === 'text/plain') {
        const reader = new FileReader()
        reader.onload = (e) => {
          const text = e.target.result
          setReportText(text)
        }
        reader.readAsText(file)
      } else if (file.type === 'application/pdf' || file.type.startsWith('image/')) {
        // For image files, upload to backend for OCR processing
        const extractedText = await uploadAndAnalyzeLabReport(file)
        if (extractedText) {
          setReportText(extractedText)
        }
      } else {
        // For other file types, show instruction message
        alert('Only image and text files are supported for upload. Please copy and paste the content for other file types.')
      }
    } catch (error) {
      console.error('Error processing file:', error)
    }
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🧬 Lab Report Decoder
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload your lab reports and get instant AI-powered analysis with clear explanations in simple terms
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Column - Upload and Input */}
          <div className="lg:col-span-2 space-y-6">
            {/* File Upload Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-3">📁</span>
                Upload Lab Report
              </h2>

              <div
                className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                  dragActive 
                    ? 'border-purple-500 bg-purple-50' 
                    : 'border-gray-300 hover:border-purple-400 hover:bg-purple-25'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.pdf,.jpg,.jpeg,.png,.gif"
                  onChange={handleFileInput}
                  className="hidden"
                />
                
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl">📋</span>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-gray-700 mb-1">
                      Drop your lab report here or click to browse
                    </p>
                    <p className="text-xs text-gray-500">
                      Supports: PDF, Images (JPG, PNG, GIF), and TXT files
                    </p>
                  </div>
                  
                  <button
                    onClick={openFileDialog}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Choose File
                  </button>
                </div>
              </div>
            </div>

            {/* Manual Text Input */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-3">✍️</span>
                Or Type/Paste Report
              </h2>

              <div className="space-y-4">
                <textarea
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder="Paste your lab report text here... Include test names, values, reference ranges, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors resize-none text-sm"
                  rows={6}
                />

                <div className="flex gap-3">
                  <button
                    onClick={handleAnalyze}
                    disabled={loading || !reportText.trim()}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <Spinner size={16} className="mr-2" />
                        Analyzing...
                      </div>
                    ) : (
                      '🧬 Decode Report'
                    )}
                  </button>

                  {labReportAnalysis && (
                    <button
                      onClick={handleClear}
                      className="px-4 py-2 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-purple-500 hover:text-purple-600 transition-all duration-300"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {err && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {err}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Analysis Results */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 h-full">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-3">🔬</span>
                AI Analysis Results
              </h2>

              {!labReportAnalysis && !loading && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🧪</span>
                  </div>
                  <p className="text-gray-500 mb-2">
                    Upload or paste your lab report to get started
                  </p>
                  <p className="text-sm text-gray-400">
                    Our AI will explain each value in simple terms
                  </p>
                </div>
              )}

              {loading && (
                <div className="text-center py-8">
                  <Spinner size={32} className="mx-auto mb-4" />
                  <p className="text-gray-600 mb-1">AI is analyzing your lab report...</p>
                  <p className="text-sm text-gray-500">This may take a few moments</p>
                </div>
              )}

              {labReportAnalysis && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200 max-h-96 overflow-y-auto">
                    <div 
                      className="prose prose-sm max-w-none text-sm"
                      dangerouslySetInnerHTML={{
                        __html: labReportAnalysis
                          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-bold">$1</strong>')
                          .replace(/### (.*?)$/gm, '<h3 class="text-base font-bold text-purple-800 mt-4 mb-2">📊 $1</h3>')
                          .replace(/## (.*?)$/gm, '<h2 class="text-lg font-bold text-purple-900 mt-6 mb-3">🔬 $1</h2>')
                          .replace(/\n/g, '<br/>')
                          .replace(/•/g, '•')
                      }}
                    />
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <div className="flex items-start">
                      <span className="text-amber-600 mr-2 text-sm">⚠️</span>
                      <div className="text-xs text-amber-800">
                        <strong>Medical Disclaimer:</strong> This AI analysis is for educational purposes only. 
                        Always consult with qualified healthcare professionals for proper medical interpretation and treatment decisions.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LabReportDecoder
