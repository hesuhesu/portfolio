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

const LABELS = [
  '강남점',
  '마포점',
  '광명점',
  '안양점',
  '부산동래점',
  '영등포점',
  '울산점',
  '인천부평점',
];

const DATA = [65, 58, 58, 45, 82, 57, 42, 52];

export default function StatsChartPublish3() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: LABELS,
        datasets: [
          {
            label: '원가율(%)',
            data: DATA,
            backgroundColor: '#5F72FF',
            borderRadius: {
              topLeft: 3,
              topRight: 3,
              bottomLeft: 0,
              bottomRight: 0,
            },
            barPercentage: 0.8,
            categoryPercentage: 0.7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: '센터별 평균 원가율',
            font: {
              size: 16,
              weight: 'bold',
              family: "'Pretendard-Bold', sans-serif",
            },
            color: '#222',
            padding: 30,
          },
          tooltip: {
            backgroundColor: 'rgba(0,0,0,0.8)',
            titleFont: { size: 12 },
            bodyFont: { size: 12 },
            callbacks: {
              label(ctx) {
                return ` ${ctx.parsed.y}%`;
              },
            },
          },
        },
        scales: {
          x: {
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
          y: {
            min: 0,
            max: 100,
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            title: {
              display: true,
              text: '원가율(%)',
              font: { size: 14, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
            ticks: {
              stepSize: 10,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
        },
      },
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
