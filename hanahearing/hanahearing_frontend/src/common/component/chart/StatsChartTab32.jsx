import * as Chart from 'chart.js';
import dayjs from 'dayjs';
import { useEffect, useMemo, useRef } from 'react';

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

const toSafeNumber = (value) => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  const parsed = Number(
    String(value ?? '')
      .replaceAll(',', '')
      .trim(),
  );
  return Number.isFinite(parsed) ? parsed : 0;
};
const formatWon = (value) =>
  `${Math.round(toSafeNumber(value)).toLocaleString('ko-KR')}원`;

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

export default function StatsChartTab32({ chartData = [], isLoading = false }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const sortedList = useMemo(
    () =>
      [...chartData].sort(
        (a, b) => dayjs(a.baseAt).valueOf() - dayjs(b.baseAt).valueOf(),
      ),
    [chartData],
  );
  const months = useMemo(
    () => sortedList.map((item) => dayjs(item.baseAt).format('YYYY-MM')),
    [sortedList],
  );
  const adData = useMemo(
    () => sortedList.map((item) => toSafeNumber(item.totalAmount) / 10000),
    [sortedList],
  );
  const yMax = useMemo(() => {
    const maxValue = Math.max(0, ...adData);
    if (maxValue <= 0) return 10;
    return Math.ceil(maxValue / 2) * 2;
  }, [adData]);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();
    const ctx = canvasRef.current.getContext('2d');

    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, '#FFBA5F');
    gradient.addColorStop(1, 'rgba(245,166,35,0.02)');

    chartRef.current = new Chart.Chart(ctx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: '광고비',
            data: adData,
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
            callbacks: {
              label(context) {
                const raw = sortedList[context.dataIndex]?.totalAmount;
                return ` 광고비: ${formatWon(raw)}`;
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
              maxRotation: 60,
              color: '#222',
            },
          },
          y: {
            min: 0,
            max: yMax,
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: Math.max(1, Math.ceil(yMax / 8)),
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
            if (!chart.legend) return;
            const original = chart.legend.fit;
            chart.legend.fit = function () {
              original.call(this);
              this.height = (this.height ?? 0) + 30;
              this.top = this.top ?? 0;
            };
          },
        },
      ],
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [adData, months, yMax]);

  return (
    <div
      style={{
        height: 400,
      }}
    >
      {isLoading ? (
        <div className="d-flex align-items-center justify-content-center h-100 color-60">
          데이터를 불러오는 중입니다.
        </div>
      ) : chartData.length === 0 ? (
        <div className="d-flex align-items-center justify-content-center h-100 color-60">
          조회 결과가 없습니다.
        </div>
      ) : (
        <canvas ref={canvasRef} />
      )}
    </div>
  );
}
