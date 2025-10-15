import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Medical AI Suite</title>
        <meta name="description" content="AI-powered medical tools and analytics" />
      </Head>

      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold text-gray-800">Medical AI Suite</h1>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/early-detection" className="block">
              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h2 className="text-xl font-bold mb-4">Early Detection</h2>
                <p className="text-gray-600">AI-powered tools for early disease detection</p>
              </div>
            </Link>

            <Link href="/diagnosis" className="block">
              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h2 className="text-xl font-bold mb-4">Diagnosis</h2>
                <p className="text-gray-600">Advanced diagnostic tools and analysis</p>
              </div>
            </Link>

            <Link href="/treatment" className="block">
              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h2 className="text-xl font-bold mb-4">Treatment</h2>
                <p className="text-gray-600">Treatment monitoring and optimization</p>
              </div>
            </Link>

            <Link href="/analytics" className="block">
              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h2 className="text-xl font-bold mb-4">Analytics</h2>
                <p className="text-gray-600">Comprehensive medical analytics and insights</p>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
