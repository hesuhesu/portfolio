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

const toTenThousandUnit = (value) => toSafeNumber(value) / 10000;
const formatWon = (value) =>
  `${Math.round(toSafeNumber(value)).toLocaleString('ko-KR')}원`;

export default function StatsChartTab51({ chartData = [], isLoading = false }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const labels = useMemo(
    () => chartData.map((item) => item.centerName ?? '-'),
    [chartData],
  );
  const dataList = useMemo(
    () => chartData.map((item) => toTenThousandUnit(item.avgSales)),
    [chartData],
  );
  const hasNegative = useMemo(
    () => dataList.some((value) => value < 0),
    [dataList],
  );
  const barColors = useMemo(
    () =>
      dataList.map((value) => {
        if (value === 0) return 'rgba(0,0,0,0)';
        return value < 0 ? '#EE5454' : '#5F72FF';
      }),
    [dataList],
  );
  const yAbsMax = useMemo(() => {
    const absMax = Math.max(...dataList.map((value) => Math.abs(value)), 0);
    if (absMax <= 0) return 10;
    return Math.ceil(absMax / 10) * 10;
  }, [dataList]);
  const yMin = useMemo(
    () => (hasNegative ? -yAbsMax : 0),
    [hasNegative, yAbsMax],
  );
  const yMax = yAbsMax;
  const yStepSize = useMemo(() => {
    const range = yMax - yMin;
    if (range <= 0) return 10;
    return Math.max(10, Math.ceil(range / 8 / 10) * 10);
  }, [yMax, yMin]);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: '평균매출',
            data: dataList,
            backgroundColor: barColors,
            borderRadius: {
              topLeft: 3,
              topRight: 3,
              bottomLeft: 0,
              bottomRight: 0,
            },
            borderSkipped: false,
            barPercentage: 0.55,
            categoryPercentage: 0.9,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          axis: 'x',
          intersect: false,
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              pointStyle: 'rectRounded',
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
                const raw = chartData[ctx.dataIndex]?.avgSales;
                return ` ${formatWon(raw)}`;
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
            min: yMin,
            max: yMax,
            afterBuildTicks(scale) {
              const values = (scale.ticks ?? []).map((tick) => tick.value);
              if (!values.includes(0)) {
                values.push(0);
                values.sort((a, b) => a - b);
                scale.ticks = values.map((value) => ({ value }));
              }
            },
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: yStepSize,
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
  }, [barColors, dataList, labels, yMax, yMin, yStepSize]);

  return (
    <div style={{ height: 460 }}>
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
