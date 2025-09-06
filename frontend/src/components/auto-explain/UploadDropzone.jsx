import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

const UploadDropzone = ({ onFileSelect, isLoading, maxSize = 10 * 1024 * 1024 }) => {
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      const error = rejectedFiles[0].errors[0];
      if (error.code === 'file-too-large') {
        alert(`File is too large. Maximum size is ${maxSize / (1024 * 1024)}MB.`);
      } else if (error.code === 'file-invalid-type') {
        alert('Invalid file type. Please upload PDF, PNG, or JPG files.');
      }
      return;
    }

    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect, maxSize]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxSize,
    multiple: false,
    disabled: isLoading
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300
          ${isDragActive || dragActive
            ? 'border-blue-500 bg-blue-50 scale-105'
            : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
          }
          ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onDragEnter={() => setDragActive(true)}
        onDragLeave={() => setDragActive(false)}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center">
          <div className="w-16 h-16 mb-4 rounded-full bg-blue-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {isLoading ? 'Processing...' : 'Upload Your Lab Report'}
          </h3>

          <p className="text-gray-600 mb-4">
            {isLoading
              ? 'Please wait while we process your file...'
              : 'Drag & drop your PDF, PNG, or JPG file here, or click to browse'
            }
          </p>

          <div className="text-sm text-gray-500">
            <p>Maximum file size: {maxSize / (1024 * 1024)}MB</p>
            <p>Supported formats: PDF, PNG, JPG</p>
          </div>

          {!isLoading && (
            <button
              type="button"
              className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors duration-200"
            >
              Choose File
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadDropzone;