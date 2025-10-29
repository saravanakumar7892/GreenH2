import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart = ({ readings }) => {
  const labels = readings.map(reading => reading.time);
  const values = readings.map(reading => reading.value);

  const data = {
    labels,
    datasets: [
      {
        label: 'sensor reading',
        data: values,
        backgroundColor: 'rgba(34,197,94,0.7)', // Tailwind's green-500
        borderColor: 'rgba(34,197,94,1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return <Bar data={data} options={options} height={150}/>;
};

export default BarChart;


