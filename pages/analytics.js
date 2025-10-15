import React from 'react';
import Head from 'next/head';

const AnalyticsPage = () => {
  return (
    <div>
      <Head>
        <title>Analytics Dashboard - Medical AI Suite</title>
        <meta name="description" content="AI-powered healthcare analytics and insights" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Analytics Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Summary Cards */}
          <div className="bg-blue-500 text-white rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">Total Patients</h3>
            <p className="text-3xl font-bold">1,234</p>
            <p className="text-sm mt-2">↑ 12% from last month</p>
          </div>
          
          <div className="bg-green-500 text-white rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">Success Rate</h3>
            <p className="text-3xl font-bold">89%</p>
            <p className="text-sm mt-2">↑ 5% from last month</p>
          </div>
          
          <div className="bg-yellow-500 text-white rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">Active Cases</h3>
            <p className="text-3xl font-bold">456</p>
            <p className="text-sm mt-2">↓ 3% from last month</p>
          </div>
          
          <div className="bg-purple-500 text-white rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">AI Accuracy</h3>
            <p className="text-3xl font-bold">95%</p>
            <p className="text-sm mt-2">↑ 2% from last month</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* AI Risk Index */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Risk Index</h2>
            <p className="text-gray-600 mb-4">
              Advanced risk assessment and prediction system.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Generate Risk Report
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View Trends
              </button>
            </div>
          </div>

          {/* AI Predictive Engine */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Predictive Engine</h2>
            <p className="text-gray-600 mb-4">
              Predict disease progression and outcomes.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Run Prediction
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View History
              </button>
            </div>
          </div>

          {/* AI Behavior Model */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Behavior Model</h2>
            <p className="text-gray-600 mb-4">
              Analyze and predict patient behavior patterns.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Analyze Behavior
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View Insights
              </button>
            </div>
          </div>

          {/* AI Chatbot */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">AI Chatbot</h2>
            <p className="text-gray-600 mb-4">
              Intelligent patient support and communication.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Start Chat
              </button>
              <button className="w-full border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                View Chat History
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnalyticsPage;
