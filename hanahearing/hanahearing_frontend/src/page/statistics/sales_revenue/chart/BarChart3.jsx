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

export const BarChart3 = ({ data }) => {
  const list = Array.isArray(data) ? data : (data?.dataList ?? []);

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
        'cc센터',
      ],
      profit: [15, 18, 16, 13, 23, 20, 15, 3, 18, 23, 5],
    };
  };

  const sampleData = generateSampleData();

  // props로 data가 왔을 때 변환
  const labels =
    list?.length > 0
      ? list?.map((item) => item.franchiseName)
      : sampleData.labels;

  const profitAmounts =
    list?.length > 0
      ? list?.map((item) => Math.trunc(item.profitAmount / 1000))
      : sampleData.profit;

  const datasets = [
    {
      label: '손익(천원)',
      data: profitAmounts,
      backgroundColor: '#3C97F4',
    },
  ];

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
        categoryPercentage: 0.3,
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
    datasets,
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
