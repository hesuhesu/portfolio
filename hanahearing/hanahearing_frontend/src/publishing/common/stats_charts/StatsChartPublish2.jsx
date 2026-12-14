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
    label: '원가율(%)',
    data: [
      64, 64, 65, 64, 64, 65, 64, 64, 64, 64, 65, 64, 64, 64, 65, 64, 64, 64,
      64, 65, 64, 64, 64, 65, 64, 64, 64,
    ],
    color: '#5F72FF',
    w: 1.5,
    r: 2,
  },
  {
    label: '인건비율(%)',
    data: [
      36, 36, 37, 38, 36, 35, 35, 34, 33, 33, 34, 35, 38, 36, 37, 39, 35, 33,
      32, 33, 32, 33, 35, 34, 33, 34, 34,
    ],
    color: '#22C5AD',
    w: 1.5,
    r: 2,
  },
  {
    label: '임차료율(%)',
    data: [
      25, 26, 27, 28, 27, 26, 25, 25, 24, 24, 25, 26, 27, 26, 26, 27, 25, 24,
      24, 24, 24, 24, 25, 24, 24, 25, 24,
    ],
    color: '#EE5454',
    w: 1.5,
    r: 2,
  },
  {
    label: '운영비율(%)',
    data: [
      5, 5, 5.2, 5, 5.1, 5, 5, 5, 5.2, 5, 5, 5.1, 5, 5, 5.2, 5, 5, 5.1, 5, 5,
      5.2, 5, 5, 5.1, 5, 5, 5,
    ],
    color: '#1D2E5D',
    w: 1.5,
    r: 2,
  },
  {
    label: '차량비율(%)',
    data: [
      3, 3, 3.1, 3, 3, 3, 3.1, 3, 3, 3, 3, 3.1, 3, 3, 3, 3.1, 3, 3, 3, 3, 3.1,
      3, 3, 3, 3, 3.1, 3,
    ],
    color: '#43E97B',
    w: 1.5,
    r: 2,
  },
  {
    label: '복리후생비율(%)',
    data: [
      2, 2, 2, 2.1, 2, 2, 2, 2.1, 2, 2, 2, 2, 2.1, 2, 2, 2, 2.1, 2, 2, 2, 2,
      2.1, 2, 2, 2, 2, 2.1,
    ],
    color: '#FA709A',
    w: 1.5,
    r: 2,
  },
  {
    label: '수수료율(%)',
    data: [
      1.5, 1.5, 1.5, 1.6, 1.5, 1.5, 1.5, 1.5, 1.6, 1.5, 1.5, 1.5, 1.5, 1.6, 1.5,
      1.5, 1.5, 1.5, 1.6, 1.5, 1.5, 1.5, 1.5, 1.6, 1.5, 1.5, 1.5,
    ],
    color: '#FF8A5F',
    w: 1.5,
    r: 2,
  },
  {
    label: '감각상각비율(%)',
    data: [
      1, 1, 1, 1, 1.1, 1, 1, 1, 1, 1.1, 1, 1, 1, 1, 1.1, 1, 1, 1, 1, 1.1, 1, 1,
      1, 1, 1.1, 1, 1,
    ],
    color: '#0077C2',
    w: 1.5,
    r: 2,
  },
  {
    label: '광고비율(%)',
    data: [
      0.5, 0.5, 0.5, 0.5, 0.5, 0.6, 0.5, 0.5, 0.5, 0.5, 0.5, 0.6, 0.5, 0.5, 0.5,
      0.5, 0.6, 0.5, 0.5, 0.5, 0.5, 0.5, 0.6, 0.5, 0.5, 0.5, 0.5,
    ],
    color: '#FFBA5F',
    w: 1.5,
    r: 2,
  },
  {
    label: '기타(%)',
    data: [
      0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.3, 0.3,
      0.3, 0.3, 0.3, 0.4, 0.3, 0.3, 0.3, 0.3, 0.4, 0.3, 0.3, 0.3,
    ],
    color: '#AFB8BF',
    w: 1.5,
    r: 2,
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

export default function StatsChartPublish2() {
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
          borderWidth: d.w,
          pointRadius: d.r,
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
          tooltip: { mode: 'index', intersect: false },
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
            min: 0,
            max: 70,
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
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
        height: 440,
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
