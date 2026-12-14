import { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';

import './hearing-comparison-chart.scss';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
);

const FREQUENCY_LABELS = ['250', '500', '1k', '2k', '4k', '8k'];

const WORN_COLOR = '#00BB7E';
const UNWORN_COLOR = '#606876';

const CHART_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      callbacks: {
        title: (items: { label?: string }[]) => `${items[0]?.label}Hz`,
        label: (item: { dataset: { label?: string }; parsed: { y: number | null } }) =>
          item.parsed.y == null
            ? `${item.dataset.label}: -`
            : `${item.dataset.label}: ${item.parsed.y}dB`,
      },
    },
  },
  scales: {
    x: {
      position: 'top' as const,
      title: {
        display: true,
        text: 'Hz',
        color: '#222',
        font: { size: 10 },
      },
      grid: {
        color: '#BDBDBD',
      },
      ticks: {
        color: '#777777',
        font: { size: 8 },
      },
    },
    y: {
      reverse: true,
      min: 0,
      max: 120,
      title: {
        display: true,
        text: 'dB HL',
        color: '#222',
        font: { size: 10 },
      },
      grid: {
        color: '#BDBDBD',
      },
      ticks: {
        stepSize: 20,
        color: '#777777',
        font: { size: 8 },
      },
    },
  },
};

const legendItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '13px',
  color: '#222',
};

type HearingComparisonChartProps = {
  wornData?: (number | null)[];
  unwornData?: (number | null)[];
  ready?: boolean;
};

function hasAnyChartPoint(values?: (number | null)[]): boolean {
  return (values ?? []).some((v) => v != null);
}

/** FF 착용 전후 주파수별 비교 차트 */
const HearingComparisonChart = ({
  wornData,
  unwornData,
  ready = true,
}: HearingComparisonChartProps) => {
  const chartData = useMemo(
    () => ({
      labels: FREQUENCY_LABELS,
      datasets: [
        {
          label: 'A 착용',
          data: wornData ?? [],
          borderColor: WORN_COLOR,
          backgroundColor: WORN_COLOR,
          pointBackgroundColor: WORN_COLOR,
          pointBorderColor: WORN_COLOR,
          pointRadius: 3,
          pointHoverRadius: 4,
          borderWidth: 1,
          tension: 0,
          fill: false,
          spanGaps: false,
        },
        {
          label: 'S 미착용',
          data: unwornData ?? [],
          borderColor: UNWORN_COLOR,
          backgroundColor: UNWORN_COLOR,
          pointBackgroundColor: UNWORN_COLOR,
          pointBorderColor: UNWORN_COLOR,
          pointRadius: 3,
          pointHoverRadius: 4,
          borderWidth: 1,
          borderDash: [6, 4],
          tension: 0,
          fill: false,
          spanGaps: false,
        },
      ],
    }),
    [unwornData, wornData],
  );

  const showChart =
    ready &&
    (hasAnyChartPoint(wornData) || hasAnyChartPoint(unwornData));

  return (
    <div className="hearing-comparison-chart">
      <div className="hearing-comparison-chart__plot">
        {showChart ? (
          <Line data={chartData} options={CHART_OPTIONS} />
        ) : (
          <p className="f-14px lh-140 t-grey t-center ptb-24px">
            {ready ? 'FF 비교 데이터가 없습니다.' : '-'}
          </p>
        )}
      </div>

      <div className="hearing-comparison-chart__legend">
        <div style={legendItemStyle}>
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: WORN_COLOR,
              display: 'inline-block',
            }}
          />
          착용 (A)
        </div>
        <div style={legendItemStyle}>
          <svg width="28" height="14" viewBox="0 0 28 14">
            <line
              x1="0"
              y1="7"
              x2="28"
              y2="7"
              stroke={UNWORN_COLOR}
              strokeWidth="2.5"
              strokeDasharray="6,4"
            />
          </svg>
          미착용 (S)
        </div>
      </div>
    </div>
  );
};

export default HearingComparisonChart;
