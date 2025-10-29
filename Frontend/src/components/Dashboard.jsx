import React from 'react';
import StatCard from './StatCard';
import EnhancedHealthChart from './EnhancedHealthChart';
import AnimatedStat from './AnimatedStat';
import { BatteryCharging } from 'lucide-react';

function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in pt-1 px-3 my-5 mx-2">
      <section>
        <div className='flex'>
          <BatteryCharging className='text-green-700 h-8 w-8 mr-2'/>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Electrolyzer Health</h1>
        </div>
        <p className="text-emerald-600 max-w-3xl">
          Electrolyzer Health provides a comprehensive view of your electrolyzer fleet's health, 
          helping you monitor and predict issues before they impact production.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-gray-300 p-6 transition-all duration-300 hover:shadow-md">
            <h3 className="text-green-500 text-lg font-medium mb-2">Total Electrolyzers</h3>
            <p className="text-4xl font-bold text-gray-800">
              <AnimatedStat endValue={2000} />
            </p>
          </div>
          <div className="bg-white rounded-lg border border-gray-300 p-6 transition-all duration-300 hover:shadow-md">
            <h3 className="text-green-500 text-lg font-medium mb-2">Electrolyzers with Issues</h3>
            <p className="text-4xl font-bold text-gray-800">
              <AnimatedStat endValue={41} />
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Electrolyzer Health Timeline</h2>
        <EnhancedHealthChart />
      </section>
    </div>
  );
}

export default Dashboard;