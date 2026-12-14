import * as Chart from 'chart.js';
import dayjs from 'dayjs';
import { useEffect, useMemo, useRef } from 'react';

Chart.Chart.register(
  Chart.LineController,
  Chart.LineElement,
  Chart.PointElement,
  Chart.LinearScale,
  Chart.CategoryScale,
  Chart.Legend,
  Chart.Tooltip,
);

type CostTrendItem = {
  baseAt: string;
  purchaseRate: number;
  laborRate: number;
  rentRate: number;
  operatingRate: number;
  vehicleRate: number;
  welfareRate: number;
  depreciationRate: number;
  adRate: number;
  etcRate: number;
};

interface Props {
  chartData: CostTrendItem[] | { list?: CostTrendItem[] } | null | undefined;
  isLoading?: boolean;
}

const RATE_META = [
  { label: '원가율(%)', key: 'purchaseRate', color: '#5F72FF' },
  { label: '인건비율(%)', key: 'laborRate', color: '#22C5AD' },
  { label: '임차료율(%)', key: 'rentRate', color: '#EE5454' },
  { label: '운영비율(%)', key: 'operatingRate', color: '#1D2E5D' },
  { label: '차량비율(%)', key: 'vehicleRate', color: '#43E97B' },
  { label: '복리후생비율(%)', key: 'welfareRate', color: '#FA709A' },
  { label: '감가상각비율(%)', key: 'depreciationRate', color: '#0077C2' },
  { label: '광고비율(%)', key: 'adRate', color: '#FFBA5F' },
  { label: '기타(%)', key: 'etcRate', color: '#AFB8BF' },
] as const;

const toSafeNumber = (value: unknown) => {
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

const clampPercent = (value: number) => Math.min(100, Math.max(0, value));

function createLegendIcon(
  color: string,
  width = 10,
  height = 5,
  circleRadius = 1.5,
) {
  const scale = 3;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);
  const cy = height / 2;

  ctx.beginPath();
  ctx.moveTo(1, cy);
  ctx.lineTo(width - 1, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(width / 2, cy, circleRadius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  return canvas;
}

export default function CostTrendRateChart({
  chartData,
  isLoading = false,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart.Chart | null>(null);
  const normalizedList = useMemo(() => {
    if (Array.isArray(chartData)) return chartData;
    if (Array.isArray(chartData?.list)) return chartData.list;
    return [];
  }, [chartData]);
  const sortedList = useMemo(
    () =>
      [...normalizedList].sort(
        (a, b) => dayjs(a.baseAt).valueOf() - dayjs(b.baseAt).valueOf(),
      ),
    [normalizedList],
  );
  const labels = useMemo(
    () => sortedList.map((item) => dayjs(item.baseAt).format('YYYY-MM')),
    [sortedList],
  );
  const datasets = useMemo(
    () =>
      RATE_META.map((rate) => ({
        label: rate.label,
        data: sortedList.map((item) =>
          clampPercent(toSafeNumber(item[rate.key])),
        ),
        borderColor: rate.color,
        borderWidth: 1.5,
        pointRadius: 2,
        pointBackgroundColor: rate.color,
        fill: false,
        tension: 0,
      })),
    [sortedList],
  );
  const yMax = 100;

  useEffect(() => {
    if (!canvasRef.current) return;
    if (isLoading || sortedList.length === 0) {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
      return;
    }
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d')!, {
      type: 'line',
      data: { labels, datasets },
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
                return chart.data.datasets.map((dataset, idx) => ({
                  text: `  ${dataset.label}`,
                  fillStyle: dataset.borderColor as string,
                  strokeStyle: dataset.borderColor as string,
                  lineWidth: 0,
                  pointStyle: createLegendIcon(dataset.borderColor as string),
                  pointStyleWidth: 10,
                  hidden: !chart.isDatasetVisible(idx),
                  datasetIndex: idx,
                }));
              },
            },
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            callbacks: {
              label(context) {
                const rawValue = toSafeNumber(
                  sortedList[context.dataIndex]?.[
                    RATE_META[context.datasetIndex]?.key
                  ],
                );
                return ` ${context.dataset.label}: ${rawValue}%`;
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
              stepSize: 10,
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
            if (!chart.legend) return;
            const original = chart.legend.fit;
            chart.legend.fit = function fitWithMargin() {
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
  }, [datasets, isLoading, labels, sortedList, yMax]);

  return (
    <div style={{ height: 440 }}>
      {isLoading ? (
        <div className="d-flex align-items-center justify-content-center h-100 color-60">
          데이터를 불러오는 중입니다.
        </div>
      ) : sortedList.length === 0 ? (
        <div className="d-flex align-items-center justify-content-center h-100 color-60">
          조회 결과가 없습니다.
        </div>
      ) : (
        <canvas ref={canvasRef} />
      )}
    </div>
  );
}
