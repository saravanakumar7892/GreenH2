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

const TemperatureGraph = ({ battery }) => {

  const temperatureChart = {
    labels: ['0min', '5min', '10min', '15min', '20min', '25min', '30min'], 
    datasets: [
      {
        label: "Temperature (°C)",
        data: battery.map((data) => Number(data.temperature)),
        borderColor: 'rgba(34,197,94,1)',
        fill: false,
        tension: 0.3, 
      },
    ],
  };

  const temperaturePercentage = Math.abs(parseFloat(((battery[0].temperature - battery[9].temperature) / 10) * 100).toFixed(2));

    return (
        <StatusCard>
            <p className="text-sm text-gray-500">Temperature (°C)</p>
            <h2 className="text-xl font-bold text-black dark:text-white">
              Temperature : 
              <span className={`${temperaturePercentage <= 0 ? 'text-green-500' : 'text-red-500'} ms-2`}>
                {temperaturePercentage <= 0 ? `${temperaturePercentage}%` : `+${temperaturePercentage}%`}
              </span> 
            </h2>
            <p className="text-sm text-gray-400 mb-2">0 min to 30 min</p>
            <Line data={temperatureChart} options={chartOptions} height={150} />
        </StatusCard>
    );
  };
  
  export default TemperatureGraph;