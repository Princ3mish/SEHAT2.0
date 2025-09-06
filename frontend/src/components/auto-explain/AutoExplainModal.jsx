import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UploadDropzone from './UploadDropzone';
import ParsingProgress from './ParsingProgress';
import RiskDonut from './RiskDonut';
import FollowUpChat from './FollowUpChat';

const AutoExplainModal = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState('upload');
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileId, setFileId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!isOpen) {
      // Reset state when modal closes
      setCurrentStep('upload');
      setSelectedFile(null);
      setFileId(null);
      setIsLoading(false);
      setResult(null);
      setActiveTab('overview');
    }
  }, [isOpen]);

  const handleFileSelect = async (file) => {
    setSelectedFile(file);
    setIsLoading(true);
    setCurrentStep('upload');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post('/api/auto-explain/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true
      });

      setFileId(response.data.fileId);
      setCurrentStep('parse');

      // Simulate processing steps
      setTimeout(() => setCurrentStep('structure'), 2000);
      setTimeout(() => setCurrentStep('explain'), 4000);
      setTimeout(() => {
        setCurrentStep('done');
        fetchResult(response.data.fileId);
      }, 6000);

    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload file. Please try again.');
      setIsLoading(false);
    }
  };

  const fetchResult = async (id) => {
    try {
      const response = await axios.get(`/api/auto-explain/result/${id}`, {
        withCredentials: true
      });
      setResult(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error('Fetch result error:', error);
      alert('Failed to fetch results. Please try again.');
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (question) => {
    try {
      const response = await axios.post(`/api/auto-explain/ask/${fileId}`, {
        question
      }, {
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      console.error('Chat error:', error);
      throw error;
    }
  };

  const handleExport = async (format) => {
    try {
      const response = await axios.get(`/api/auto-explain/export/${fileId}?format=${format}`, {
        responseType: 'blob',
        withCredentials: true
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `lab-analysis-${fileId}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">GenAI Lab Report Decoder</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {currentStep === 'upload' && !fileId && (
            <div className="text-center">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Lab Report</h3>
                <p className="text-gray-600">Get AI-powered explanations in simple language</p>
              </div>
              <UploadDropzone onFileSelect={handleFileSelect} isLoading={isLoading} />
            </div>
          )}

          {(currentStep !== 'upload' || fileId) && (
            <div className="space-y-6">
              <ParsingProgress currentStage={currentStep} />

              {currentStep === 'done' && result && (
                <div className="space-y-6">
                  {/* Results Tabs */}
                  <div className="border-b border-gray-200">
                    <nav className="flex space-x-8">
                      {[
                        { id: 'overview', label: 'Overview' },
                        { id: 'details', label: 'Per-Test Details' },
                        { id: 'summary', label: 'Doctor Summary' },
                        { id: 'faqs', label: 'FAQs' }
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`py-2 px-1 border-b-2 font-medium text-sm ${
                            activeTab === tab.id
                              ? 'border-blue-500 text-blue-600'
                              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </nav>
                  </div>

                  {/* Tab Content */}
                  <div className="min-h-[400px]">
                    {activeTab === 'overview' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment</h3>
                          <RiskDonut riskLevel={result.analysis?.riskLevel} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-gray-700 leading-relaxed">
                              {result.analysis?.summary || 'Analysis summary will appear here.'}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'details' && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Results</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="bg-gray-50">
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Test Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Value</th>
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Unit</th>
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Range</th>
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Flag</th>
                              </tr>
                            </thead>
                            <tbody>
                              {result.structuredResults?.map((test, index) => (
                                <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                                  <td className="px-4 py-2 text-sm text-gray-900">{test.canonicalName}</td>
                                  <td className="px-4 py-2 text-sm text-gray-900">{test.value}</td>
                                  <td className="px-4 py-2 text-sm text-gray-600">{test.unit}</td>
                                  <td className="px-4 py-2 text-sm text-gray-600">Normal Range</td>
                                  <td className="px-4 py-2 text-sm">
                                    <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                                      Normal
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {activeTab === 'summary' && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Doctor Summary</h3>
                        <div className="bg-blue-50 rounded-lg p-6">
                          <p className="text-gray-800 leading-relaxed whitespace-pre-line">
                            {result.analysis?.doctorSummary || 'Doctor summary will appear here.'}
                          </p>
                        </div>
                      </div>
                    )}

                    {activeTab === 'faqs' && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>
                        <div className="space-y-4">
                          {result.faqs?.map((faq, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg p-4">
                              <h4 className="font-medium text-gray-900 mb-2">{faq.question}</h4>
                              <p className="text-gray-700 text-sm">{faq.answer}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Export and Chat */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Results</h3>
                      <div className="flex space-x-4">
                        <button
                          onClick={() => handleExport('json')}
                          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors duration-200"
                        >
                          Download JSON
                        </button>
                        <button
                          onClick={() => handleExport('txt')}
                          className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors duration-200"
                        >
                          Download Text
                        </button>
                      </div>
                    </div>

                    <div>
                      <FollowUpChat fileId={fileId} onSendMessage={handleSendMessage} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              ⚠️ This tool is for educational purposes only and not a substitute for professional medical advice.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors duration-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoExplainModal;