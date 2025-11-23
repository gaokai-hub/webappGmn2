import React, { useState } from 'react';
import DistributionSim from './components/DistributionSim';
import ConfidenceInterval from './components/ConfidenceInterval';
import DataAnalysis from './components/DataAnalysis';
import HypothesisTesting from './components/HypothesisTesting';
import { AreaChart, BarChart2, FileText, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('distribution');

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white py-10 shadow-md">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">
            Statistical Distribution Simulation Analysis Tool
          </h1>
          <p className="text-blue-100 text-lg opacity-90 max-w-2xl mx-auto">
            Data analysis and visualization through simulation of different probability distributions
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-4 -mt-8 mb-12">
        <div className="bg-white rounded-t-xl shadow-lg border-b border-gray-200 overflow-hidden">
          {/* Navigation Tabs */}
          <div className="flex flex-wrap border-b border-gray-200 bg-white">
            <button
              onClick={() => setActiveTab('distribution')}
              className={`flex-1 py-4 px-6 text-sm md:text-base font-medium transition-all duration-200 flex items-center justify-center gap-2
                ${activeTab === 'distribution' 
                  ? 'border-b-4 border-blue-600 text-blue-700 bg-blue-50/50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
            >
              <BarChart2 size={18} />
              Probability Distribution Simulation
            </button>
            <button
              onClick={() => setActiveTab('confidence')}
              className={`flex-1 py-4 px-6 text-sm md:text-base font-medium transition-all duration-200 flex items-center justify-center gap-2
                ${activeTab === 'confidence' 
                  ? 'border-b-4 border-blue-600 text-blue-700 bg-blue-50/50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
            >
              <AreaChart size={18} />
              Confidence Interval Analysis
            </button>
            <button
              onClick={() => setActiveTab('data')}
              className={`flex-1 py-4 px-6 text-sm md:text-base font-medium transition-all duration-200 flex items-center justify-center gap-2
                ${activeTab === 'data' 
                  ? 'border-b-4 border-blue-600 text-blue-700 bg-blue-50/50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
            >
              <FileText size={18} />
              Data Analysis
            </button>
            <button
              onClick={() => setActiveTab('hypothesis')}
              className={`flex-1 py-4 px-6 text-sm md:text-base font-medium transition-all duration-200 flex items-center justify-center gap-2
                ${activeTab === 'hypothesis' 
                  ? 'border-b-4 border-blue-600 text-blue-700 bg-blue-50/50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
            >
              <Activity size={18} />
              Hypothesis Testing
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white shadow-lg rounded-b-xl min-h-[600px] p-1">
          {activeTab === 'distribution' && <DistributionSim />}
          {activeTab === 'confidence' && <ConfidenceInterval />}
          {activeTab === 'data' && <DataAnalysis />}
          {activeTab === 'hypothesis' && <HypothesisTesting />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Statistical Analysis Tool. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
