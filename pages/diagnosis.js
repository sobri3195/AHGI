import React from 'react';
import Head from 'next/head';

const DiagnosisPage = () => {
  return (
    <div>
      <Head>
        <title>Diagnosis Tools - Medical AI Suite</title>
        <meta name="description" content="AI-powered diagnostic tools for medical professionals" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Diagnosis Tools</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* AI Sputum Classifier */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Sputum Classifier</h2>
            <p className="text-gray-600 mb-4">
              Upload sputum sample images for automated classification and analysis.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Upload Sample
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View Demo
              </button>
            </div>
          </div>

          {/* AI Lung Sound Fusion */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Lung Sound Fusion</h2>
            <p className="text-gray-600 mb-4">
              Advanced analysis of lung sounds using multi-modal AI processing.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Record Sound
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View Demo
              </button>
            </div>
          </div>

          {/* AI Decision Support */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Decision Support</h2>
            <p className="text-gray-600 mb-4">
              Get AI-powered insights and recommendations based on patient data.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Start Analysis
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View Demo
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-4">1</div>
              <h3 className="font-semibold mb-2">Upload Data</h3>
              <p className="text-gray-600">Upload patient samples or data for analysis</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">2</div>
              <h3 className="font-semibold mb-2">AI Analysis</h3>
              <p className="text-gray-600">Our AI models process and analyze the data</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">3</div>
              <h3 className="font-semibold mb-2">Get Results</h3>
              <p className="text-gray-600">Receive detailed analysis and recommendations</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DiagnosisPage;
