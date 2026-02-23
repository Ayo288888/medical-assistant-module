"use client";

import React, { useState } from 'react';
import Tooltip from '../components/Tooltip';
import ChatWidget from '../components/ChatWidget';

export default function Dashboard() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">MedAI</span>
              <span className="ml-2 text-sm text-gray-500 border-l pl-2 border-gray-300">
                Educational Research Tool
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                Research Mode
              </span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Breast Cancer Diagnostic Workflow</h1>
          <p className="mt-2 text-gray-600">
            Multimodal analysis using TabNet (clinical) and MedCLIP (imaging) models.
            <br />
            <span className="text-sm text-yellow-600 font-medium">
              ⚠ This tool is for educational purposes only. Do not use for actual medical diagnosis.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Clinical Data Section (TabNet Mock) */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Clinical Data (TabNet)
              </h2>
              <span className="text-xs font-mono text-gray-400">Model v2.1</span>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Patient Age
                </label>
                <input type="number" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. 45" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Tooltip term="Tissue Composition" definition="Refers to the physical makeup of the breast tissue (fatty vs dense)." />
                </label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Select composition...</option>
                  <option>Fatty</option>
                  <option>Scattered Fibroglandular</option>
                  <option>Heterogeneously Dense</option>
                  <option>Extremely Dense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Tooltip term="Margin Type" definition="Describes the edge of a mass (e.g., circumscribed vs spiculated)." />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Circumscribed', 'Indistinct', 'Angular', 'Spiculated'].map((type) => (
                    <button key={type} className="border border-gray-200 rounded-md py-2 text-sm hover:bg-blue-50 hover:border-blue-300 transition-colors">
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Imaging Section (MedCLIP Mock) */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center">
                <svg className="w-5 h-5 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Imaging Analysis (MedCLIP)
              </h2>
              <span className="text-xs font-mono text-gray-400">Vision Transformer</span>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-xl h-64 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
               <svg className="w-12 h-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
               </svg>
               <span className="text-sm text-gray-500">Upload Ultrasound Image</span>
               <span className="text-xs text-gray-400 mt-1">Supports DICOM, PNG, JPG</span>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Automated Findings</h3>
              <div className="bg-blue-50 rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                   <span className="text-sm text-gray-700">
                     <Tooltip term="Echogenic Halo" definition="A ring-like area of brightness surrounding a nodule." />
                   </span>
                   <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">Not Detected</span>
                </div>
                <div className="flex items-center justify-between">
                   <span className="text-sm text-gray-700">Shape Irregularity</span>
                   <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">High Probability</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Prediction Output Mock */}
        <div className="mt-8 bg-gray-900 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
             <div>
               <h3 className="text-lg font-bold">Multimodal Prediction</h3>
               <p className="text-sm text-gray-400">Combined confidence score</p>
             </div>
             <div className="text-right">
                <div className="text-3xl font-bold text-green-400">87%</div>
                <div className="text-xs text-gray-500">Confidence</div>
             </div>
          </div>
          <div className="mt-4 w-full bg-gray-700 rounded-full h-2.5">
            <div className="bg-green-400 h-2.5 rounded-full" style={{ width: '87%' }}></div>
          </div>
          <p className="mt-4 text-xs text-gray-500 italic">
            * This score represents the model's statistical confidence based on the provided inputs. It is not a medical diagnosis.
          </p>
        </div>

      </main>

      <ChatWidget />
    </div>
  );
}
