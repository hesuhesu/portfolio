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

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
);

// x축 라벨 (주파수)
const FREQUENCY_LABELS = ['250', '500', '1k', '2k', '4k', '8k'];

// 더미 데이터 (dB HL, 값이 클수록 청력이 나쁨 → y축은 reverse 처리)
const WORN_DATA = [24, 27, 34, 41, 45, 47]; // 착용
const UNWORN_DATA = [31, 35, 42, 49, 52, 55]; // 비착용

const WORN_COLOR = '#00BB7E';
const UNWORN_COLOR = '#606876';

const data = {
  labels: FREQUENCY_LABELS,
  datasets: [
    {
      label: '착용',
      data: WORN_DATA,
      borderColor: WORN_COLOR,
      backgroundColor: WORN_COLOR,
      pointBackgroundColor: WORN_COLOR,
      pointBorderColor: WORN_COLOR,
      pointRadius: 3,
      pointHoverRadius: 4,
      borderWidth: 1,
      tension: 0,
      fill: false,
    },
    {
      label: '비착용',
      data: UNWORN_DATA,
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
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false, // 커스텀 하단 범례를 별도로 그림
    },
    tooltip: {
      callbacks: {
        title: (items: any[]) => `${items[0]?.label}Hz`,
        label: (item: any) => `${item.dataset.label}: ${item.parsed.y}dB`,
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

const HearingComparisonChart = () => {
  return (
    <div style={{ width: '100%', height: '100%', margin: '0 auto' }}>
      <div style={{ height: 'calc(100% - 45px)' }}>
        <Line data={data} options={options} />
      </div>

      {/* 커스텀 범례: 착용(원+실선), 비착용(점선) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '32px',
          marginTop: '16px',
        }}
      >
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
          착용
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
          비착용
        </div>
      </div>
    </div>
  );
};

export default HearingComparisonChart;
