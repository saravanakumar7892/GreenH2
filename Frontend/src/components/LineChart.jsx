import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import StatusCard from './StatusCard';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend
);

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
  },
  scales: {
    x: {
      grid: { display: true },
    },
    y: {
      grid: { display: false },
      ticks: { display: false },
    },
  },
  elements: {
    line: {
      borderColor: 'rgba(34,197,94,1)', // Tailwind green-500
      backgroundColor: 'rgba(34,197,94,0.2)',
      tension: 0.4,
    },
    point: {
      radius: 4,
    },
  },
};

const sampleData = [5, 5.5, 6, 5.7, 5.8, 6.2, 5.6, 6.5, 6.3, 5.9, 6.4, 6.2, 5.8, 6.6, 6.1]; // 15 values

const cycleChart = {
  labels: ['Cycle 1', 'Cycle 10', 'Cycle 20', 'Cycle 30'],
  datasets: [
    {
      data: sampleData,
      fill: false,
    },
  ],
};

const timeChart = {
  labels: ['0 min', '10 min', '20 min', '30 min'],
  datasets: [
    {
      data: sampleData.map((val) => val * 1.05), // slight variation
      fill: false,
    },
  ],
};

const PerformanceGraphs = () => {
  return (
    <div className="flex gap-6">
      {/* Left Graph */}
      <StatusCard>
        <p className="text-sm text-gray-500">Capacity (Ah)</p>
        <h2 className="text-xl font-bold text-black dark:text-white">
          Cycle Count: <span className="text-red-600">-10%</span>
        </h2>
        <p className="text-sm text-gray-400 mb-2">Cycle 1 to Cycle 30</p>
        <Line data={cycleChart} options={chartOptions} height={150} />
      </StatusCard>

      {/* Right Graph */}
      <StatusCard>
        <p className="text-sm text-gray-500">Temperature (°C)</p>
        <h2 className="text-xl font-bold text-black dark:text-white">
          Time (min): <span className="text-green-600">+5%</span>
        </h2>
        <p className="text-sm text-gray-400 mb-2">0 min to 30 min</p>
        <Line data={timeChart} options={chartOptions} height={150} />
      </StatusCard>
    </div>
  );
};

export default PerformanceGraphs;