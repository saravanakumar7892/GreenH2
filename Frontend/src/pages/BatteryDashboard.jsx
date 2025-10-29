import BatteryTable from "../components/BatteryTable";
import React, { useState } from 'react';
import BatteryStatus from '../components/BatteryStatus';
import { BatteryFull } from 'lucide-react';
import { batteryData, b0005Data, b0006Data, b0007Data, b0018Data } from '../assets/fuelCellData';
import VoltageGraph from "../components/VoltageChart";
import TemperatureGraph from "../components/TemperatureChart";
import CapacityGraph from "../components/CapacityChart";

const batteryOptions = {
  B0005: b0005Data,
  B0006: b0006Data,
  B0007: b0007Data,
  B0018: b0018Data,
};

function BatteryDashboard() {
  const [selectedBattery, setSelectedBattery] = useState("B0005");
  var batteryHealthIndex = 0; 
  if ( selectedBattery === 'B0006' ){
    batteryHealthIndex = 1;
  } else if ( selectedBattery === 'B0007' ){
    batteryHealthIndex = 2;
  } else if ( selectedBattery === 'B0018' ){
    batteryHealthIndex = 3;
  }

  const handleChange = (e) => {
    setSelectedBattery(e.target.value);
  };

  return (
    <div className="flex flex-col pt-2 px-3 my-5 mx-2">
      <div className="w-full max-w-4xl">
        <div className="flex flex-col mb-6">
          <div className="flex items-center mb-2">
            <BatteryFull className="text-green-700 mr-2 h-8 w-8" />
            <h1 className="text-2xl font-bold">Battery Monitoring Dashboard</h1>
          </div>
          <p className="text-emerald-600 mb-2">Track and analyse battery performance and status</p>
          
          {/* Dropdown for selecting battery */}
          <div className="mt-6">
            <label className="mr-2 font-medium text-black dark:text-white">Select Battery:</label>
            <select
              value={selectedBattery}
              onChange={handleChange}
              className="border border-gray-300 rounded px-2 py-1"
            >
              {Object.keys(batteryOptions).map((key) => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>
        </div>
        {/* graphs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BatteryStatus data={batteryData[batteryHealthIndex]} />
          <VoltageGraph battery={batteryOptions[selectedBattery]}/>
          <TemperatureGraph battery={batteryOptions[selectedBattery]}/>
          <CapacityGraph battery={batteryOptions[selectedBattery]}/>
        </div>
      </div>

      <div className="my-8">
        <BatteryTable battery={batteryOptions[selectedBattery]} />
      </div>
    </div>
  );
}

export default BatteryDashboard;