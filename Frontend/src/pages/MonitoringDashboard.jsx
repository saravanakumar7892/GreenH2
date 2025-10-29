import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BatteryStatus from '../components/BatteryStatus';
import { BatteryFull } from 'lucide-react';
import { batteryData } from '../assets/fuelCellData';


function MonitoringDashboard() {

  const navigate = useNavigate();

  return (
    <div className="flex flex-col pt-2 px-3 my-5 mx-2">
      <div className="w-full max-w-4xl">
        <div className="flex flex-col mb-6">
          <div className='flex justify-between'>
            <div className='flex'>
              <BatteryFull className="text-green-700 mr-2 h-8 w-8" />
              <h1 className="text-2xl font-bold mb-2">Multi-Battery Analytics</h1>
            </div>
            <button 
              onClick={() => navigate('/fuelcell/monitoring-dashboard/battery-insights')}
              className="px-2 py-1 text-green-500 hover:bg-green-500 hover:text-white font-semibold transition transform duration-200 border border-green-500 rounded-lg">Compare</button>
          </div>
          <p className="text-emerald-600">Track and analyse battery performance and status</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3">
          <BatteryStatus data={batteryData[0]} />
          <BatteryStatus data={batteryData[1]} />
          <BatteryStatus data={batteryData[2]} />
          <BatteryStatus data={batteryData[3]} />
        </div>
      </div>
    </div>
  );
}

export default MonitoringDashboard;