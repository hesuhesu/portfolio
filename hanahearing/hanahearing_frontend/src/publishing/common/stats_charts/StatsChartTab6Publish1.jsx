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

const REVENUE = [
  140, 150, 148, 175, 160, 155, 140, 125, 100, 120, 118, 125, 130, 142, 120,
  118, 125, 120, 80, 95, 110, 115, 112, 100, 105, 100, 98,
];
const TOTAL_COST = [
  158, 160, 198, 175, 160, 158, 145, 140, 100, 125, 125, 130, 150, 155, 125,
  122, 130, 125, 95, 100, 118, 130, 120, 110, 115, 108, 100,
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

export default function StatsChartTab6Publish1() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();
    const ctx = canvasRef.current.getContext('2d');

    const revenueGradient = ctx.createLinearGradient(0, 0, 0, 350);
    revenueGradient.addColorStop(0, '#F5626280');
    revenueGradient.addColorStop(1, 'rgba(231, 127, 140, 0.02)');

    const costGradient = ctx.createLinearGradient(0, 0, 0, 350);
    costGradient.addColorStop(0, '#5F78E980');
    costGradient.addColorStop(1, 'rgba(130, 150, 220, 0.02)');

    chartRef.current = new Chart.Chart(ctx, {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: [
          {
            label: '매출액',
            data: REVENUE,
            borderColor: '#F56262',
            borderWidth: 1.5,
            pointRadius: 3,
            pointBackgroundColor: '#F56262',
            fill: true,
            backgroundColor: revenueGradient,
            tension: 0,
            order: 2,
          },
          {
            label: '총 비용',
            data: TOTAL_COST,
            borderColor: '#5F78E9',
            borderWidth: 2,
            pointRadius: 3,
            pointBackgroundColor: '#5F78E9',
            fill: true,
            backgroundColor: costGradient,
            tension: 0,
            order: 1,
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
            min: 60,
            max: 200,
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: 20,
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
    <div
      style={{
        height: 500,
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
