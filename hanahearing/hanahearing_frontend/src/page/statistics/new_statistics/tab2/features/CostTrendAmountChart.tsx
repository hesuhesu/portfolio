import * as Chart from 'chart.js';
import dayjs from 'dayjs';
import { useEffect, useMemo, useRef } from 'react';

Chart.Chart.register(
  Chart.BarController,
  Chart.BarElement,
  Chart.LinearScale,
  Chart.CategoryScale,
  Chart.Legend,
  Chart.Tooltip,
);

type CostTrendItem = {
  baseAt: string;
  purchaseAmount: number;
  totalLabor: number;
  rentExpense: number;
  operatingExpense: number;
  vehicleExpense: number;
  employeeBenefitsExpense: number;
  depreciationExpense: number;
  adExpense: number;
  etc: number;
};

interface Props {
  chartData: CostTrendItem[] | { list?: CostTrendItem[] } | null | undefined;
  isLoading?: boolean;
}

const DATASET_META = [
  { label: '원가', key: 'purchaseAmount', color: '#5F72FF' },
  { label: '인건비', key: 'totalLabor', color: '#22C5AD' },
  { label: '임차료', key: 'rentExpense', color: '#EE5454' },
  { label: '운영비', key: 'operatingExpense', color: '#1D2E5D' },
  { label: '차량비', key: 'vehicleExpense', color: '#43E97B' },
  { label: '복리후생', key: 'employeeBenefitsExpense', color: '#FA709A' },
  { label: '감가상각', key: 'depreciationExpense', color: '#0077C2' },
  { label: '광고비', key: 'adExpense', color: '#FFBA5F' },
  { label: '기타', key: 'etc', color: '#AFB8BF' },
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

const toTenThousandUnit = (value: unknown) => toSafeNumber(value) / 10000;
const formatWon = (value: unknown) => {
  const amount = Math.round(toSafeNumber(value));
  return `${amount.toLocaleString('ko-KR')}원`;
};

export default function CostTrendAmountChart({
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
      DATASET_META.map((dataset) => ({
        label: dataset.label,
        data: sortedList.map((item) => toTenThousandUnit(item[dataset.key])),
        backgroundColor: dataset.color,
        borderRadius: 0,
        borderSkipped: false,
        barPercentage: 0.8,
        categoryPercentage: 0.7,
      })),
    [sortedList],
  );

  const yMax = useMemo(() => {
    const totals = sortedList.map((item) =>
      DATASET_META.reduce(
        (sum, dataset) => sum + toTenThousandUnit(item[dataset.key]),
        0,
      ),
    );
    const maxValue = Math.max(0, ...totals);
    if (maxValue <= 0) return 100;
    return Math.ceil(maxValue / 10) * 10;
  }, [sortedList]);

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
      type: 'bar',
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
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
            callbacks: {
              label(context) {
                const dataIndex = context.dataIndex;
                const datasetIndex = context.datasetIndex;
                const key = DATASET_META[datasetIndex]?.key;
                const rawItem = sortedList[dataIndex];
                if (!key || !rawItem) {
                  return ` ${context.dataset.label}: 0원`;
                }
                return ` ${context.dataset.label}: ${formatWon(rawItem[key])}`;
              },
            },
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
            max: yMax,
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              stepSize: Math.max(10, Math.ceil(yMax / 8 / 10) * 10),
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
  }, [datasets, isLoading, labels, sortedList.length, yMax]);

  return (
    <div style={{ height: 550 }}>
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
