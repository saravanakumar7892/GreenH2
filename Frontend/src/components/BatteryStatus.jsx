import React from 'react';
import StatusCard from './StatusCard';
import BarChart from './BarChart';
// import LineChart from './LineChart';

const BatteryStatus = ({ data }) => {

  return (
    <StatusCard>
      <div className="text-sm text-gray-500">Health (%)</div>
      
      <div className="text-xl font-bold">
        Health : 
        <span className={`${data.health < 75 ? 'text-red-500' : 'text-green-500'} ms-2`}>
          {data.health}%
        </span>
      </div>
      
      <div className="text-sm text-gray-400 mb-2">Last 24 Hours</div>
      
      <BarChart readings={data.readings}/>
    </StatusCard>
  );
};

export default BatteryStatus;