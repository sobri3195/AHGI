import React from 'react';
import Head from 'next/head';

const TreatmentPage = () => {
  return (
    <div>
      <Head>
        <title>Treatment Monitoring - Medical AI Suite</title>
        <meta name="description" content="AI-powered treatment monitoring and optimization tools" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Treatment Monitoring</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* AI Adherence Tracker */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Adherence Tracker</h2>
            <p className="text-gray-600 mb-4">
              Track and optimize medication adherence with AI-powered insights.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Start Tracking
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View Reports
              </button>
            </div>
          </div>

          {/* AI Side-Effect Detector */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Side-Effect Detector</h2>
            <p className="text-gray-600 mb-4">
              Monitor and detect treatment side effects in real-time.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Report Symptoms
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View History
              </button>
            </div>
          </div>

          {/* AI Nutrition Predictor */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Nutrition Predictor</h2>
            <p className="text-gray-600 mb-4">
              Get personalized nutrition recommendations during treatment.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Get Analysis
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View Plan
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold mb-6">Treatment Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold mb-2">Adherence Score</h3>
              <div className="text-3xl text-green-600">92%</div>
              <p className="text-sm text-gray-600 mt-2">Last 30 days</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-semibold mb-2">Side Effects</h3>
              <div className="text-3xl text-yellow-600">Low</div>
              <p className="text-sm text-gray-600 mt-2">Current status</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold mb-2">Nutrition Status</h3>
              <div className="text-3xl text-blue-600">Good</div>
              <p className="text-sm text-gray-600 mt-2">Based on latest data</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TreatmentPage;
