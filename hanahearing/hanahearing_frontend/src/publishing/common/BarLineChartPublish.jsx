import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
);

export const BarLineChartPublish = () => {
  const generateSampleData = () => {
    return {
      sales: [
        2300000, 1800000, 1200000, 2000000, 900000, 1600000, 2200000, 800000,
        1100000,
      ],
      margin: [
        1500000, -150000, 1400000, 1500000, -300000, 1600000, 2200000, 1900000,
        -300000,
      ],
      salesCount: [15, 25, 70, 22, 12, 20, 28, 24, 10, 16],
      marginRate: [13, 50, 18, 50, 10, 16, 70, 45, 30, 5],
    };
  };

  const sampleData = generateSampleData();

  const chartIcon1 = new Image();
  chartIcon1.src =
    process.env.PUBLIC_URL + '/assets/icons/chart_pointstyle_1.svg';
  const chartIcon2 = new Image();
  chartIcon2.src =
    process.env.PUBLIC_URL + '/assets/icons/chart_pointstyle_2.svg';

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 4,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          boxWidth: 18,
          boxHeight: 18,
          padding: 30,
          color: '#222222',
          font: {
            size: 16,
            lineHeight: 1,
            family: "'Pretendard-Regular', sans-serif",
          },
          generateLabels: function (chart) {
            const defaults = ChartJS.defaults;
            const legend = defaults.plugins.legend;
            const labels = legend.labels.generateLabels(chart);

            // 포인트 스타일 설정
            labels.forEach((label) => {
              if (label.text.includes('판매건수(건)')) {
                label.pointStyle = chartIcon1;
              } else if (label.text.includes('마진율(%)')) {
                label.pointStyle = chartIcon2;
              } else {
                label.pointStyle = 'rectRounded';
              }
            });

            // 원하는 순서로 재정렬
            const order = [
              '판매액(원)',
              '마진(원)',
              '판매건수(건)',
              '마진율(%)',
            ];
            const orderedLabels = [];

            order.forEach((text) => {
              const foundLabel = labels.find((label) => label.text === text);
              if (foundLabel) {
                orderedLabels.push(foundLabel);
              }
            });

            // 나머지 라벨 추가 (혹시 모를 추가 라벨이 있을 경우)
            labels.forEach((label) => {
              if (!order.includes(label.text)) {
                orderedLabels.push(label);
              }
            });

            return orderedLabels;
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
          callback: function (value, index, ticks) {
            const labels = [
              'Starkey 3\nSeries 1',
              'Starkey 3\nSeries 13',
              'Starkey 3\nSeries 110',
              'Starkey 3\nSeries 110',
              'Starkey 3\nSeries 1',
              'Starkey 3\nSeries 11',
              'Starkey 3\nSeries 111',
              'Starkey 3\nSeries 1',
              'Starkey 3\nSeries 110',
            ];
            return labels[index] ? labels[index].split('\n') : value;
          },
        },
      },
      y: {
        beginAtZero: true,
        min: -500000,
        max: 2500000,
        ticks: {
          stepSize: 500000,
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
      y1: {
        position: 'right',
        min: -20,
        max: 80,
        ticks: {
          stepSize: 20,
          color: '#222222',
          font: {
            size: 16,
            family: "'Pretendard-Regular', sans-serif",
          },
          callback: function (value) {
            return value.toLocaleString();
          },
        },
        grid: {
          display: false,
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
    labels: [
      'Starkey 3 Series 1',
      'Starkey 3 Series 13',
      'Starkey 3 Series 110',
      'Starkey 3 Series 110',
      'Starkey 3 Series 1',
      'Starkey 3 Series 11',
      'Starkey 3 Series 111',
      'Starkey 3 Series 1',
      'Starkey 3 Series 110',
    ],
    datasets: [
      {
        type: 'bar',
        label: '판매액(원)',
        data: sampleData.sales,
        backgroundColor: '#48CF84',
        yAxisID: 'y',
        order: 3,
      },
      {
        type: 'bar',
        label: '마진(원)',
        data: sampleData.margin,
        backgroundColor: '#7367F0',
        yAxisID: 'y',
        order: 4,
      },
      {
        type: 'line',
        label: '판매건수(건)',
        data: sampleData.salesCount,
        borderColor: '#3C97F4',
        backgroundColor: '#3C97F4',
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: '#3C97F4',
        yAxisID: 'y1',
        order: 1,
      },
      {
        type: 'line',
        label: '마진율(%)',
        data: sampleData.marginRate,
        borderColor: '#FFBE0B',
        backgroundColor: '#FFBE0B',
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: '#FFBE0B',
        yAxisID: 'y1',
        order: 2,
      },
    ],
  };

  return (
    <div
      style={{ width: '100%', height: 'auto', minHeight: '370px' }}
      className="bar_chart_custom_wrap"
    >
      <Bar options={options} data={chartData} />
    </div>
  );
};
