import * as Chart from 'chart.js';
import { useEffect, useRef } from 'react';

Chart.Chart.register(
  Chart.BarController,
  Chart.BarElement,
  Chart.LinearScale,
  Chart.CategoryScale,
  Chart.Legend,
  Chart.Tooltip,
);

export default function StatsChartTab62({ chartData }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !chartData) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const allValues = [
      ...chartData.profitData.filter((v) => v !== null),
      ...chartData.lossData.filter((v) => v !== null),
    ];

    const minValue = Math.min(...allValues, 0);
    const maxValue = Math.max(...allValues, 0);

    const padding = Math.max(Math.abs(minValue), Math.abs(maxValue)) * 0.15;

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: chartData.labels,
        datasets: [
          {
            label: '수익',
            data: chartData.profitData,
            backgroundColor: '#3D78E6',
            borderRadius: {
              topLeft: 3,
              topRight: 3,
              bottomLeft: 0,
              bottomRight: 0,
            },
            borderSkipped: false,
            barPercentage: 0.65,
            categoryPercentage: 0.8,
          },
          {
            label: '손실',
            data: chartData.lossData,
            backgroundColor: '#FF5D5D',
            borderRadius: {
              topLeft: 0,
              topRight: 0,
              bottomLeft: 3,
              bottomRight: 3,
            },
            borderSkipped: false,
            barPercentage: 0.65,
            categoryPercentage: 0.8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,

        interaction: {
          mode: 'index',
          intersect: false,
          axis: 'x',
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              pointStyle: 'rectRounded',
              padding: 30,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(0,0,0,0.8)',
            titleFont: { size: 12 },
            bodyFont: { size: 12 },
          },
        },
        scales: {
          x: {
            stacked: true,
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
              maxRotation: 60,
            },
          },
          y: {
            stacked: true,
            min: Math.floor(minValue - padding),
            max: Math.ceil(maxValue + padding),
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: 2,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
        },
      },
      plugins: [
        {
          id: 'legendMargin',
          beforeInit(chart) {
            const original = chart.legend.fit;
            chart.legend.fit = function () {
              original.call(this);
              this.height += 30;
              this.top = 0;
            };
          },
        },
      ],
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [chartData]);

  return (
    <div style={{ height: 500 }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
