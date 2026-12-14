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
  '구글 SA',
  '구글 SA운영비',
  '파워링크',
  '브랜드컨텐츠',
  '메타DA',
  '메타DA운영비',
  '자사몰관리',
  '영상/디자인',
  '기타',
];

const DATA = [52, 10, 45, 33, 35, 4, 23, 14, 8];

export default function StatsChartTab3Publish1() {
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
            label: '총 지출(백만원)',
            data: DATA,
            backgroundColor: '#2C8BFF',
            borderRadius: 3,
            barThickness: 18,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            align: 'center',
            labels: {
              usePointStyle: true,
              pointStyle: 'rectRounded',
              boxWidth: 18,
              boxHeight: 18,
              padding: 30,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
          tooltip: {
            backgroundColor: 'rgba(0,0,0,0.8)',
            titleFont: { size: 12 },
            bodyFont: { size: 12 },
            callbacks: {
              label(ctx) {
                return ` ${ctx.parsed.x} 백만원`;
              },
            },
          },
        },
        scales: {
          x: {
            min: 0,
            max: 60,
            border: { color: '#DDDDDD' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: 10,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
          y: {
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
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
        height: 400,
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
