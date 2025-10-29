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

const CapacityGraph = ({ battery }) => {

  const capacityChart = {
    labels: ['Cycle 1', 'Cycle 5', 'Cycle 10', 'Cycle 15', 'Cycle 20', 'Cycle 25', 'Cycle 30'], 
    datasets: [
      {
        label: "Capacity (Ah)",
        data: battery.map((data) => Number(data.capacity)),
        borderColor: 'rgba(34,197,94,1)',
        fill: false,
        tension: 0.8, 
      },
    ],
  };

  const capacityPercentage = parseFloat(((battery[0].capacity - battery[9].capacity) / 10) * 100).toFixed(2);

    return (
        <StatusCard>
            <p className="text-sm text-gray-500">Capacity (Ah)</p>
            <h2 className="text-xl font-bold text-black dark:text-white">
                Capacity : 
                <span className={`${capacityPercentage >= 0 ? 'text-green-500' : 'text-red-500'} ms-2`}>
                  {capacityPercentage >= 0 ? `+${capacityPercentage}%` : `-${capacityPercentage}%`}
                </span> 
            </h2>
            <p className="text-sm text-gray-400 mb-2">Cycle 1 to Cycle 30</p>
            <Line data={capacityChart} options={chartOptions} height={150} />
        </StatusCard>
    );
  };
  
  export default CapacityGraph;