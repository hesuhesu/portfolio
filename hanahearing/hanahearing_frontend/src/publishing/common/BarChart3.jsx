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

export const BarChart3 = ({ datasets = [] }) => {
  const generateSampleData = () => {
    return {
      profit: [15, 18, 16, 13, 23, 20, 15, 3, 18, 23, 5],
    };
  };

  const sampleData = generateSampleData();

  // 기본 datasets 설정 (props가 없을 때 사용)
  const defaultDatasets = [
    {
      label: '손익(천원)',
      data: sampleData.profit,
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
          usePointStyle: true, // 점 스타일 사용 (정사각형)
          pointStyle: 'rectRounded', // 사각형 모양
          boxWidth: 18, // 정사각형 크기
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
          color: '#222222', // x축 라벨 색상 변경
          font: {
            size: 16, // x축 라벨 사이즈 16px
            family: "'Pretendard-Regular', sans-serif",
          },
        },
      },
      y: {
        beginAtZero: true,
        max: 25,
        ticks: {
          stepSize: 5,
          color: '#222222',
          font: {
            size: 16, // y축 라벨 사이즈 16px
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
    datasets: {
      bar: {
        categoryPercentage: 0.3,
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
    datasets: datasets.length > 0 ? datasets : defaultDatasets,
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
