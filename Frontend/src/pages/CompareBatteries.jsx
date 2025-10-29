import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { compareBatteryData } from '../assets/fuelCellData';
import { Line } from 'react-chartjs-2';
import { BatteryFull } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const metrics = ['capacity', 'voltage', 'temperature'];

const colors = [
  'rgba(34,197,94,1)', // green
  'rgba(59,130,246,1)', // blue
  'rgba(234,88,12,1)', // orange
  '#eab308', // red
];

export default function CompareBatteries() {
  const navigate = useNavigate();
  const [selectedBatteries, setSelectedBatteries] = useState(['0', '1']);
  const [selectedMetric, setSelectedMetric] = useState('capacity');
  const [combinedView, setCombinedView] = useState(true);

  const labels = ['Cycle 1', 'Cycle 5', 'Cycle 10', 'Cycle 15', 'Cycle 20', 'Cycle 25', 'Cycle 30'];

  const generateDataset = (batteryIndex, metric, color) => {
    const battery = compareBatteryData[batteryIndex];
    return {
      label: `Battery ${Number(batteryIndex) + 1}`,
      data: battery.map((d) => Number(d[metric])),
      borderColor: color,
      backgroundColor: `${color}33`,
      fill: false,
      tension: 0.4,
    };
  };

  const chartData = {
    labels,
    datasets: selectedBatteries.map((index, i) =>
      generateDataset(index, selectedMetric, colors[i % colors.length])
    ),
  };

  const getChartOptions = (showTitle = true) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true },
      title: {
        display: showTitle,
        text: `${selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)} vs Cycle`,
        font: {
          size: 18,
          weight: 'bold',
        },
        padding: {
          top: 10,
          bottom: 30,
        },
      },
    },
    elements: { line: { tension: 1 } },
  });

  const handleCheckboxChange = (index) => {
    setSelectedBatteries((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="p-6">
        <button
            onClick={() => navigate('/fuelcell/monitoring-dashboard')}
            className="mb-6 text-sm font-medium text-gray-600 hover:text-green-500"
          >
            ← Back
          </button>
        <div className='flex'>
            <BatteryFull className="text-green-700 mr-2 h-8 w-8" />
            <h1 className="text-2xl font-bold ">Battery Insights</h1>
        </div>
        <p className="text-emerald-600 mb-6">Compare battery metrics at a glance</p>

      <div className="flex flex-wrap gap-8 mb-6">
        {/* Battery Checkbox Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Batteries</label>
          <div className="space-y-1">
            {compareBatteryData.map((_, index) => {
              const id = index.toString();
              return (
                <label key={id} className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    value={id}
                    checked={selectedBatteries.includes(id)}
                    onChange={() => handleCheckboxChange(id)}
                    className="rounded"
                  />
                  <span>Battery {Number(id) + 1}</span>
                </label>
              );
            })}
          </div>
        </div>
        {/* Metric Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Compare By</label>
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="w-48 border border-gray-300 rounded p-2"
          >
            {metrics.map((metric) => (
              <option key={metric} value={metric}>
                {metric.charAt(0).toUpperCase() + metric.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* View Toggle */}
        <div className="flex flex-col justify-end">
          <label className="inline-flex items-center">
            <input
              type="checkbox"
              checked={combinedView}
              onChange={() => setCombinedView(!combinedView)}
              className="mr-2"
            />
            Combined View
          </label>
        </div>
      </div>

      {/* Chart Display */}
      {combinedView ? (
        <div style={{ height: '700px' }}>
          <Line data={chartData} options={getChartOptions(true)} />
        </div>
      ) : (
        <>
            <h2 className="text-lg font-semibold mb-4">
                {selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)} vs Cycle
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedBatteries.map((index, i) => (
                <div key={index} className="bg-white p-4 rounded shadow">
                    <h2 className="font-semibold mb-2">Battery {Number(index) + 1}</h2>
                    <div style={{ height: '300px' }}>
                    <Line
                        data={{
                        labels,
                        datasets: [generateDataset(index, selectedMetric, colors[i % colors.length])],
                        }}
                        options={getChartOptions(false)} // Title disabled
                    />
                    </div>
                </div>
                ))}
            </div>
        </>
      )}
    </div>
  );
}