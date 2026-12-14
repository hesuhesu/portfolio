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
import dayjs from 'dayjs';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export const BarChart = ({ data, hidePurchaseAndProfit = false }) => {
  // 혹시 객체로 들어올 경우 대비
  const list = Array.isArray(data) ? data : (data?.dataList ?? []);

  // API에서 받은 data 배열 가공
  const generateChartData = () => {
    // 최신순으로 들어온 데이터를 월 기준 오름차순 정렬
    const sorted = [...list].sort(
      (a, b) => new Date(a.month).getTime() - new Date(b.month).getTime(),
    );

    return {
      labels: sorted.map((item) => dayjs(item.month).format('YYYY.MM')),
      sales: sorted.map((item) => item.saleAmount),
      purchase: sorted.map((item) => item.purchaseAmount),
      profit: sorted.map((item) => item.profitAmount),
    };
  };

  const chartProcessed = generateChartData();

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
            return value?.toLocaleString();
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
    labels: chartProcessed.labels,
    datasets: hidePurchaseAndProfit
      ? [
          {
            label: '매출',
            data: chartProcessed.sales,
            backgroundColor: '#48CF84',
          },
        ]
      : [
          {
            label: '매출',
            data: chartProcessed.sales,
            backgroundColor: '#48CF84',
          },
          {
            label: '매입',
            data: chartProcessed.purchase,
            backgroundColor: '#7367F0',
          },
          {
            label: '영업손익',
            data: chartProcessed.profit,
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
