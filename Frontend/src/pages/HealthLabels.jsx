import React from 'react';
import { BatteryCharging } from 'lucide-react';

const healthLabels = [
  {
    id: 1,
    stack_issue: 'No Issue',
    h2_path_issue: 'Issue',
    air_path_issue: 'No Issue',
    water_path_issue: 'No Issue',
    sensor_fault: 'No Issue'
  },
  {
    id: 2,
    stack_issue: 'No Issue',
    h2_path_issue: 'No Issue',
    air_path_issue: 'Issue',
    water_path_issue: 'No Issue',
    sensor_fault: 'No Issue'
  },
  {
    id: 3,
    stack_issue: 'No Issue',
    h2_path_issue: 'No Issue',
    air_path_issue: 'No Issue',
    water_path_issue: 'Issue',
    sensor_fault: 'No Issue'
  },
  {
    id: 4,
    stack_issue: 'No Issue',
    h2_path_issue: 'No Issue',
    air_path_issue: 'No Issue',
    water_path_issue: 'No Issue',
    sensor_fault: 'Issue'
  },
  {
    id: 5,
    stack_issue: 'Issue',
    h2_path_issue: 'No Issue',
    air_path_issue: 'No Issue',
    water_path_issue: 'No Issue',
    sensor_fault: 'No Issue'
  },
  {
    id: 6,
    stack_issue: 'No Issue',
    h2_path_issue: 'Issue',
    air_path_issue: 'No Issue',
    water_path_issue: 'No Issue',
    sensor_fault: 'No Issue'
  },
  {
    id: 7,
    stack_issue: 'No Issue',
    h2_path_issue: 'No Issue',
    air_path_issue: 'Issue',
    water_path_issue: 'No Issue',
    sensor_fault: 'No Issue'
  },
  {
    id: 8,
    stack_issue: 'No Issue',
    h2_path_issue: 'No Issue',
    air_path_issue: 'No Issue',
    water_path_issue: 'Issue',
    sensor_fault: 'No Issue'
  },
  {
    id: 9,
    stack_issue: 'No Issue',
    h2_path_issue: 'No Issue',
    air_path_issue: 'No Issue',
    water_path_issue: 'No Issue',
    sensor_fault: 'Issue'
  },
  {
    id: 10,
    stack_issue: 'Issue',
    h2_path_issue: 'No Issue',
    air_path_issue: 'No Issue',
    water_path_issue: 'No Issue',
    sensor_fault: 'No Issue'
  }
];

function HealthLabels() {
  const getStatusColor = (status) => {
    return status === 'Issue' ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800';
  };

  return (
    <div className="space-y-4 pt-2 px-3 my-5 mx-2">
      <div className='flex m-0'>
        <BatteryCharging className='text-green-700 h-8 w-8 mr-2'/>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Health Labels</h1>
      </div>
      
      <p className="text-emerald-600 mt-0 pt-0">Electrolyzer health labels</p>
      
      <div className="bg-white rounded-lg border border-gray-300  overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stack Issue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">H2 Path Issue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Air Path Issue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Water Path Issue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sensor Fault</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {healthLabels.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(row.stack_issue)}`}>
                      {row.stack_issue}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(row.h2_path_issue)}`}>
                      {row.h2_path_issue}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(row.air_path_issue)}`}>
                      {row.air_path_issue}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(row.water_path_issue)}`}>
                      {row.water_path_issue}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(row.sensor_fault)}`}>
                      {row.sensor_fault}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default HealthLabels;