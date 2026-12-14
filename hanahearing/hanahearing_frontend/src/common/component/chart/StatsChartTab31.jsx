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
const formatWon = (value) =>
  `${Math.round(toSafeNumber(value)).toLocaleString('ko-KR')}원`;

export default function StatsChartTab31({ chartData = [], isLoading = false }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const labels = useMemo(
    () => chartData.map((item) => item.platformName ?? '-'),
    [chartData],
  );
  const dataList = useMemo(
    () => chartData.map((item) => toSafeNumber(item.totalAmount) / 10000),
    [chartData],
  );
  const xMax = useMemo(() => {
    const maxValue = Math.max(0, ...dataList);
    if (maxValue <= 0) return 10;
    return Math.ceil(maxValue / 10) * 10;
  }, [dataList]);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: '총 지출',
            data: dataList,
            backgroundColor: '#2C8BFF',
            borderRadius: 3,
            barThickness: 18,
            minBarLength: 6,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'nearest',
          axis: 'y',
          intersect: false,
        },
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
                const raw = chartData[ctx.dataIndex]?.totalAmount;
                return ` ${formatWon(raw)}`;
              },
            },
          },
        },
        scales: {
          x: {
            min: 0,
            max: xMax,
            border: { color: '#DDDDDD' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: Math.max(5, Math.ceil(xMax / 6 / 5) * 5),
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
  }, [dataList, labels, xMax]);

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
