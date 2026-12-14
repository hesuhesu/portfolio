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

export const BarChart2 = ({ data }) => {
  const list = Array.isArray(data) ? data : (data?.dataList ?? []);

  // 샘플 데이터 (data 없을 때)
  const generateSampleData = () => {
    return {
      labels: [
        'ㄱㄱ센터',
        'ㄴㄴ센터',
        'ㄷㄷ센터',
        'ㄹㄹ센터',
        'ㅁㅁ센터',
        'ㅂㅂ센터',
        'ㅅㅅ센터',
        'ㅇㅇ센터',
        'aa센터',
        'bb센터',
      ],
      sales: [
        30000, 78000, 60000, 88000, 60000, 89000, 93000, 99000, 50000, 50000,
      ],
      purchase: [
        30000, 49000, 56000, 53000, 59000, 55000, 57000, 60000, 51000, 52000,
      ],
    };
  };

  const sampleData = generateSampleData();

  // 실제 데이터 있을 때 변환
  const labels =
    list.length > 0
      ? list.map((item) => item.franchiseName)
      : sampleData.labels;

  const sales =
    list.length > 0
      ? list.map((item) => Math.trunc(item.saleAmount / 1000))
      : sampleData.sales;

  const purchases =
    list.length > 0
      ? list.map((item) => Math.trunc(item.purchaseAmount / 1000))
      : sampleData.purchase;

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
        ticks: {
          includeBounds: true, // 0 포함 강제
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
        categoryPercentage: 0.5,
        barPercentage: 1.0,
        borderRadius: {
          topLeft: 8,
          topRight: 8,
          bottomLeft: 8,
          bottomRight: 8,
        },
      },
    },
  };

  const chartData = {
    labels,
    datasets: [
      {
        label: '매출(천원)',
        data: sales,
        backgroundColor: '#48CF84',
      },
      {
        label: '매입(천원)',
        data: purchases,
        backgroundColor: '#7367F0',
      },
    ],
  };

  return (
    <div
      style={{ width: '100%', height: 'auto', maxHeight: '290px' }}
      className="bar_chart_custom_wrap"
    >
      <Bar options={options} data={chartData} />
    </div>
  );
};
