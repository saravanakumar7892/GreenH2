import React from 'react';
import { BatteryCharging } from 'lucide-react';

export default function FuelCell() {
  return (
    <div className=" px-6 pt-40 bg-white text-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4 text-green-600">Fuel Cell Anomaly Detection</h1>
        <p className="text-lg text-gray-600 mb-6">
          Welcome to the Fuel Cell module. Here, you can monitor real-time battery data, track performance anomalies,
          and gain critical insights into fuel cell behavior through interactive dashboards.
        </p>
        <div className="grid gap-6 md:grid-cols-2 mt-10">
          <div className="p-6 border border-gray-200 rounded-lg shadow hover:shadow-md transition duration-300">
            <h2 className="text-xl font-semibold text-green-500 mb-2">Monitoring Dashboard</h2>
            <p className="text-gray-600">
              View live battery metrics like voltage, temperature, and capacity. Quickly detect outliers and analyze trends over time.
            </p>
          </div>
          <div className="p-6 border border-gray-200 rounded-lg shadow hover:shadow-md transition duration-300">
            <h2 className="text-xl font-semibold text-green-500 mb-2">Battery Dashboard</h2>
            <p className="text-gray-600">
              Explore detailed battery analytics, compare performance across different units, and evaluate their efficiency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}