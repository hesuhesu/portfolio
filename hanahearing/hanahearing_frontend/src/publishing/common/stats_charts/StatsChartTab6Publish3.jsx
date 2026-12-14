import { useEffect, useRef } from 'react';
import * as Chart from 'chart.js';

Chart.Chart.register(
  Chart.LineController,
  Chart.LineElement,
  Chart.PointElement,
  Chart.LinearScale,
  Chart.CategoryScale,
  Chart.Filler,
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

const DATASETS = [
  {
    label: '매출액',
    data: [
      140, 155, 180, 175, 135, 140, 135, 125, 120, 130, 155, 100, 105, 100, 105,
      100, 100, 95, 100, 98, 100, 105, 100, 95, 130, 100, 95,
    ],
    color: '#7367F0',
  },
  {
    label: '매출총이익',
    data: [
      55, 60, 65, 62, 55, 50, 48, 50, 48, 50, 55, 48, 50, 55, 50, 48, 50, 48,
      50, 52, 55, 52, 50, 48, 55, 50, 48,
    ],
    color: '#FA9332',
  },
  {
    label: '판관비',
    data: [
      50, 55, 58, 55, 50, 48, 45, 48, 45, 48, 52, 45, 48, 52, 48, 45, 48, 45,
      48, 50, 52, 50, 48, 45, 52, 48, 45,
    ],
    color: '#96CD67',
  },
  {
    label: '순수익',
    data: [
      5, 8, 10, 5, -15, -20, -25, -15, -20, -10, 0, -25, -20, -15, -10, -20,
      -15, -20, -10, -5, 5, 0, -10, -20, 8, -10, -20,
    ],
    color: '#3D78E6',
  },
];

function createLegendIcon(color, width = 10, height = 5, circleRadius = 1.5) {
  const scale = 3;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const cy = height / 2;

  ctx.beginPath();
  ctx.moveTo(1, cy);
  ctx.lineTo(width - 1, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.lineCap = 'round';
  ctx.stroke();

  // 가운데 원
  ctx.beginPath();
  ctx.arc(width / 2, cy, circleRadius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  return canvas;
}

export default function StatsChartTab6Publish3() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: DATASETS.map((d) => ({
          label: d.label,
          data: d.data,
          borderColor: d.color,
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: d.color,
          fill: false,
          tension: 0,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 10,
              boxHeight: 8,
              padding: 40,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
              generateLabels(chart) {
                return chart.data.datasets.map((ds, i) => ({
                  text: '  ' + ds.label,
                  fillStyle: ds.borderColor,
                  strokeStyle: ds.borderColor,
                  lineWidth: 0,
                  pointStyle: createLegendIcon(ds.borderColor),
                  pointStyleWidth: 10,
                  hidden: !chart.isDatasetVisible(i),
                  datasetIndex: i,
                }));
              },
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
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
              maxRotation: 60,
            },
          },
          y: {
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: 50,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
        },
        interaction: { mode: 'nearest', axis: 'x', intersect: false },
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
    <div style={{ height: 380 }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
