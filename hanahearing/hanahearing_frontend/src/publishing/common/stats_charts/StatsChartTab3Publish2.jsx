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

const AD_DATA = [
  11, 13, 16.5, 15, 13, 13, 12.5, 11.5, 9, 6.5, 9.5, 9, 10.5, 11.5, 11, 9, 9, 9,
  6.5, 6.5, 7, 8, 10, 8.5, 6.5, 7.5, 6,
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

export default function StatsChartTab3Publish2() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();
    const ctx = canvasRef.current.getContext('2d');

    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, '#FFBA5F');
    gradient.addColorStop(1, 'rgba(245,166,35,0.02)');

    chartRef.current = new Chart.Chart(ctx, {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: [
          {
            label: '광고비',
            data: AD_DATA,
            borderColor: '#FFBA5F',
            borderWidth: 2.5,
            pointRadius: 3.5,
            pointBackgroundColor: '#FFBA5F',
            pointBorderWidth: 0,
            fill: true,
            backgroundColor: gradient,
            tension: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            align: 'center',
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
            backgroundColor: '#333',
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
              maxRotation: 60,
              color: '#222',
            },
          },
          y: {
            min: 2,
            max: 18,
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
    <div
      style={{
        height: 500,
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
