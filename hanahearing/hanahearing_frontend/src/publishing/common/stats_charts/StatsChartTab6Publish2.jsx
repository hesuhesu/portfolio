import { useEffect, useRef } from 'react';
import * as Chart from 'chart.js';

Chart.Chart.register(
  Chart.BarController,
  Chart.BarElement,
  Chart.LinearScale,
  Chart.CategoryScale,
  Chart.Legend,
  Chart.Tooltip,
);

const MONTHS = [
  '2025-08',
  '2025-09',
  '2025-10',
  '2025-11',
  '2025-12',
  '2026-01',
  '2026-02',
  '2026-03',
  '2026-04',
  '2026-05',
  '2026-06',
  '2026-07',
  '2026-08',
  '2026-09',
  '2026-10',
  '2026-11',
  '2026-12',
  '2027-01',
  '2027-02',
  '2027-03',
  '2027-04',
  '2027-05',
  '2027-06',
  '2027-07',
  '2027-08',
  '2027-09',
  '2027-10',
];

const RAW_DATA = [
  -0.5, 2, -0.3, 13, 1, -0.5, -2, 4, 2.5, 6, 12, 3, 5.5, 9, 6.5, 9, 8.5, 8, 2,
  7, 7.5, 3, 3, 3, 3, -1, -1, 4, 4.5, -0.8,
];

// 양수 데이터 (수익)
const PROFIT_DATA = RAW_DATA.map((v) => (v >= 0 ? v : null));
// 음수 데이터 (손실)
const LOSS_DATA = RAW_DATA.map((v) => (v < 0 ? v : null));

export default function StatsChartTab6Publish2() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: MONTHS,
        datasets: [
          {
            label: '수익',
            data: PROFIT_DATA,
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
            data: LOSS_DATA,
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
  }, []);

  return (
    <div style={{ height: 500 }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
