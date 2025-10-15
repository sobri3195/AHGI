import React from 'react';
import Head from 'next/head';

const EarlyDetectionPage = () => {
  return (
    <div>
      <Head>
        <title>Early Detection - Medical AI Suite</title>
        <meta name="description" content="AI-powered early detection tools for medical diagnosis" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Early Detection Tools</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* AI Cough Analyzer */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Cough Analyzer</h2>
            <p className="text-gray-600 mb-4">
              Upload a cough recording for instant analysis of respiratory patterns.
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Try Demo
            </button>
          </div>

          {/* AI Chest X-ray */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Chest X-ray</h2>
            <p className="text-gray-600 mb-4">
              Upload chest X-rays for automated analysis and detection of abnormalities.
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Try Demo
            </button>
          </div>

          {/* AI Breath Pattern */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Breath Pattern</h2>
            <p className="text-gray-600 mb-4">
              Record breathing patterns for AI-powered analysis and early detection.
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Coming Soon
            </button>
          </div>

          {/* AI Voice Biomarker */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Voice Biomarker</h2>
            <p className="text-gray-600 mb-4">
              Analyze voice patterns to detect potential health conditions.
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Coming Soon
            </button>
          </div>

          {/* Adaptive Questionnaire */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Adaptive Questionnaire</h2>
            <p className="text-gray-600 mb-4">
              AI-powered questionnaire that adapts to your responses for better diagnosis.
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Coming Soon
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EarlyDetectionPage;
