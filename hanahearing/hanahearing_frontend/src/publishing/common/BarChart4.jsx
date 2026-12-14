import React from 'react';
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export const BarChart4 = () => {
  const generateSampleData = () => {
    return {
      reserve: [3, 1, 3, 2, 1, 5, 4, 3],
      sales: [1, 3, 2, 5, 2, 1, 2, 4],
      fix: [5, 2, , 1, 3, 4, 2, 1],
      experience: [3, 2, 1, 3, 2, 3, 4, 6],
    };
  };

  const sampleData = generateSampleData();

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 5,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'rectRounded',
          boxWidth: 18,
          boxHeight: 18,
          padding: 30,
          color: '#222222',
          font: {
            size: 16,
            lineHeight: 1,
            family: "'Pretendard-Regular', sans-serif",
          },
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          color: '#ABABAB',
        },
        offset: true,
        ticks: {
          color: '#222222',
          font: {
            size: 16,
            family: "'Pretendard-Regular', sans-serif",
          },
        },
      },
      y: {
        beginAtZero: true,
        max: 6,
        ticks: {
          stepSize: 2,
          color: '#222222',
          font: {
            size: 16,
            family: "'Pretendard-Regular', sans-serif",
          },
          callback: function (value) {
            return value.toLocaleString();
          },
          padding: 10,
        },
        grid: {
          color: '#ABABAB',
        },
        border: {
          display: false,
        },
      },
    },
    datasets: {
      bar: {
        categoryPercentage: 0.6,
        barPercentage: 1.0,
        borderRadius: {
          topLeft: 8,
          topRight: 8,
          bottomLeft: 0,
          bottomRight: 0,
        },
      },
    },
  };

  const chartData = {
    labels: [
      '2023.10.01',
      '2023.10.02',
      '2023.10.03',
      '2023.10.04',
      '2023.10.05',
      '2023.10.06',
      '2023.10.07',
      '2023.10.08',
    ],
    datasets: [
      {
        label: '예약',
        data: sampleData.reserve,
        backgroundColor: '#22C5AD',
      },
      {
        label: '판매',
        data: sampleData.sales,
        backgroundColor: '#863DE6',
      },
      {
        label: '수리',
        data: sampleData.fix,
        backgroundColor: '#FFBE0B',
      },
      {
        label: 'T',
        data: sampleData.experience,
        backgroundColor: '#7DC563',
      },
    ],
  };

  return (
    <div
      style={{ width: '100%', height: 'auto', maxHeight: '340px' }}
      className="bar_chart_custom_wrap"
    >
      <Bar options={options} data={chartData} />
    </div>
  );
};
