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

const DATASETS = [
  {
    label: '원가',
    data: [
      55, 60, 48, 92, 80, 50, 38, 42, 58, 60, 55, 65, 52, 55, 45, 50, 55, 45,
      50, 55, 60, 65, 60, 55, 50, 60, 62,
    ],
    color: '#5F72FF',
  },
  {
    label: '인건비',
    data: [
      5, 5, 5, 6, 5, 5, 4, 4, 5, 5, 5, 5, 5, 5, 4, 5, 5, 4, 5, 5, 5, 5, 5, 5, 4,
      5, 5,
    ],
    color: '#22C5AD',
  },
  {
    label: '임차료',
    data: [
      3, 3, 3, 3, 3, 3, 2, 2, 3, 3, 3, 3, 3, 3, 2, 3, 3, 2, 3, 3, 3, 3, 3, 3, 2,
      3, 3,
    ],
    color: '#EE5454',
  },
  {
    label: '운영비',
    data: [
      2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 2, 2, 2,
      2, 3,
    ],
    color: '#1D2E5D',
  },
  {
    label: '차량비',
    data: [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1,
    ],
    color: '#43E97B',
  },
  {
    label: '복리후생',
    data: [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1,
    ],
    color: '#FA709A',
  },
  {
    label: '수수료',
    data: [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1,
    ],
    color: '#FF8A5F',
  },
  {
    label: '감각상각',
    data: [
      2, 2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1,
      2, 2,
    ],
    color: '#0077C2',
  },
  {
    label: '광고비',
    data: [
      18, 22, 25, 30, 24, 20, 15, 12, 18, 16, 22, 20, 18, 17, 14, 14, 16, 10,
      12, 14, 18, 16, 14, 12, 10, 14, 16,
    ],
    color: '#FFBA5F',
  },
  {
    label: '기타',
    data: [
      5, 5, 5, 6, 5, 5, 4, 4, 5, 5, 5, 6, 5, 5, 5, 5, 5, 4, 5, 5, 5, 5, 5, 5, 4,
      5, 5,
    ],
    color: '#AFB8BF',
  },
];

export default function StatsChartPublish1() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: MONTHS,
        datasets: DATASETS.map((d) => ({
          label: d.label,
          data: d.data,
          backgroundColor: d.color,
          borderRadius: 0,
          borderSkipped: false,
          barPercentage: 0.8, // ← 추가 (0~1, 작을수록 얇음)
          categoryPercentage: 0.7, // ← 추가 (0~1, 작을수록 간격 넓음)
        })),
      },
      options: {
        layout: {
          padding: { top: 0 },
        },
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            padding: { top: 0 },
            labels: {
              usePointStyle: true,
              pointStyle: 'rectRounded',
              boxWidth: 18,
              boxHeight: 18,
              padding: 40,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(0,0,0,0.8)',
            titleFont: { size: 15 },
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
              maxRotation: 60,
              color: '#222',
            },
          },
          y: {
            stacked: true,
            min: 0,
            max: 160,
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: 20,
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
        {
          id: 'stackedBorderRadius',
          beforeDraw(chart) {
            const meta = chart.getDatasetMeta.bind(chart);
            const totalDS = chart.data.datasets.length;

            for (let dsIndex = 0; dsIndex < totalDS; dsIndex++) {
              const m = meta(dsIndex);
              if (!m.visible) continue;

              m.data.forEach((bar) => {
                if (dsIndex === 0) {
                  // 맨 아래 데이터셋
                  bar.options.borderRadius = 0;
                } else if (dsIndex === totalDS - 1) {
                  // 맨 위 데이터셋: 상단만 둥글게
                  bar.options.borderRadius = {
                    topLeft: 3,
                    topRight: 3,
                    bottomLeft: 0,
                    bottomRight: 0,
                  };
                } else {
                  // 중간 데이터셋: 둥글기 없음
                  bar.options.borderRadius = 0;
                }
              });
            }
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
        height: 550,
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
