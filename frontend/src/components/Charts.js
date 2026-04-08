import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Charts = ({ data }) => {
    const labels = data.map(item => item.month);
    const levels = data.map(item => item.level);

    const chartData = {
        labels,
        datasets: [
            {
                label: 'Predicted Reservoir Level (%)',
                data: levels,
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.5)',
                yAxisID: 'y',
                tension: 0.3
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                title: {
                    display: true,
                    text: 'Level (%)'
                }
            }
        },
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: '6-Month Reservoir Level Forecast',
            },
        },
    };

    return (
        <div className="chart-wrapper">
            <Line options={options} data={chartData} />
        </div>
    );
};

export default Charts;
