import React from 'react';
import { BatteryCharging } from 'lucide-react';

const sensorData = [
  {
    id: 1,
    timestamp: '2022-02-01 17:15:00',
    voltage: '3.2 V',
    pressure: '14.1 psi',
    temperature: '65 °F',
    humidity: '42 %'
  },
  {
    id: 2,
    timestamp: '2022-02-01 17:30:00',
    voltage: '3.1 V',
    pressure: '13.9 psi',
    temperature: '64 °F',
    humidity: '41 %'
  },
  {
    id: 3,
    timestamp: '2022-02-01 17:45:00',
    voltage: '3.0 V',
    pressure: '13.8 psi',
    temperature: '63 °F',
    humidity: '40 %'
  },
  {
    id: 4,
    timestamp: '2022-02-01 18:00:00',
    voltage: '2.9 V',
    pressure: '13.6 psi',
    temperature: '62 °F',
    humidity: '39 %'
  },
  {
    id: 5,
    timestamp: '2022-02-01 18:15:00',
    voltage: '2.8 V',
    pressure: '13.5 psi',
    temperature: '61 °F',
    humidity: '38 %'
  },
  {
    id: 6,
    timestamp: '2022-02-01 18:30:00',
    voltage: '2.7 V',
    pressure: '13.3 psi',
    temperature: '60 °F',
    humidity: '37 %'
  },
  {
    id: 7,
    timestamp: '2022-02-01 18:45:00',
    voltage: '2.6 V',
    pressure: '13.2 psi',
    temperature: '59 °F',
    humidity: '36 %'
  },
  {
    id: 8,
    timestamp: '2022-02-01 19:00:00',
    voltage: '2.5 V',
    pressure: '13.0 psi',
    temperature: '58 °F',
    humidity: '35 %'
  },
  {
    id: 9,
    timestamp: '2022-02-01 19:15:00',
    voltage: '2.4 V',
    pressure: '12.9 psi',
    temperature: '57 °F',
    humidity: '34 %'
  },
  {
    id: 10,
    timestamp: '2022-02-01 19:30:00',
    voltage: '2.3 V',
    pressure: '12.7 psi',
    temperature: '56 °F',
    humidity: '33 %'
  }
];

function SensorData() {
  return (
    <div className="space-y-4 pt-2 px-3 my-5 mx-2">

      <div className='flex m-0'>
        <BatteryCharging className='text-green-700 h-8 w-8 mr-2'/>
        <h1 className="text-2xl font-bold text-black mb-2">Sensor Data</h1>
      </div>
  
      <p className="text-emerald-600 mt-0 pt-0">Showing 1-10 of 500 entries</p>
      
      <div className="bg-white rounded-lg border border-gray-300 overflow-hidden ">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Voltage</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pressure</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Temperature</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Humidity</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sensorData.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.timestamp}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.voltage}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.pressure}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.temperature}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.humidity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SensorData;