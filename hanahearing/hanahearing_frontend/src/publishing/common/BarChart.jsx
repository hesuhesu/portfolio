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

export const BarChart = () => {
  const generateSampleData = () => {
    return {
      sales: [30000, 78000, 60000, 88000, 60000, 89000, 93000, 99000],
      purchase: [30000, 49000, 56000, 53000, 59000, 55000, 57000, 60000],
      profit: [33000, 29000, 60000, 60000, 37000, 60000, 36000, 39000],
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
        max: 100000,
        ticks: {
          stepSize: 20000,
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
          // drawTicks: true,
          // tickLength: 2,
        },
        border: {
          display: false,
        },
      },
    },
    // layout: {
    //   padding: {
    //     left: 50, // 왼쪽 끝 padding
    //     right: 50, // 오른쪽 끝 padding
    //   },
    // },
    datasets: {
      bar: {
        categoryPercentage: 0.5,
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
      '2024.08',
      '2024.09',
      '2024.10',
      '2024.11',
      '2024.12',
      '2025.01',
      '2025.02',
      '2025.03',
    ],
    datasets: [
      {
        label: '매출',
        data: sampleData.sales,
        backgroundColor: '#48CF84',
      },
      {
        label: '매입',
        data: sampleData.purchase,
        backgroundColor: '#7367F0',
      },
      {
        label: '영업손익',
        data: sampleData.profit,
        backgroundColor: '#3C97F4',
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
