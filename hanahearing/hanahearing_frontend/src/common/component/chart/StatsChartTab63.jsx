import * as Chart from 'chart.js';
import { useEffect, useRef } from 'react';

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

export default function StatsChartTab63({ chartData }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !chartData) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const datasets = [
      {
        label: '매출액',
        data: chartData.sales,
        color: '#7367F0',
      },
      {
        label: '매출총이익',
        data: chartData.grossProfit,
        color: '#FA9332',
      },
      {
        label: '판관비',
        data: chartData.sgaExpense,
        color: '#96CD67',
      },
      {
        label: '순수익',
        data: chartData.netProfit,
        color: '#3D78E6',
      },
    ];

    const allValues = datasets.flatMap((d) => d.data);
    const min = Math.min(...allValues);
    const max = Math.max(...allValues);

    const padding = (max - min) * 0.1 || 10;

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: chartData.labels,
        datasets: datasets.map((d) => ({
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
            min: Math.floor(min - padding),
            max: Math.ceil(max + padding),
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
  }, [chartData]);

  return (
    <div style={{ height: 380 }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
