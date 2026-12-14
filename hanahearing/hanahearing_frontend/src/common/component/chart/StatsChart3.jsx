import * as Chart from 'chart.js';
import { useEffect, useMemo, useRef } from 'react';

Chart.Chart.register(
  Chart.BarController,
  Chart.BarElement,
  Chart.LinearScale,
  Chart.CategoryScale,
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

export default function StatsChart3({ chartData = [], isLoading = false }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const labels = useMemo(
    () => chartData.map((item) => item.centerName ?? '-'),
    [chartData],
  );
  const dataList = useMemo(
    () => chartData.map((item) => toSafeNumber(item.avgPurchaseRate)),
    [chartData],
  );
  const yMax = useMemo(() => {
    const maxValue = Math.max(0, ...dataList);
    if (maxValue <= 0) return 100;
    return Math.ceil(maxValue / 10) * 10;
  }, [dataList]);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (isLoading || chartData.length === 0) {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
      return;
    }
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: '원가율(%)',
            data: dataList,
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
            max: yMax,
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
  }, [chartData.length, dataList, isLoading, labels, yMax]);

  return (
    <div style={{ height: 380 }}>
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
