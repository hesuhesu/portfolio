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
  type ChartDataset,
  type ChartOptions,
} from 'chart.js';
import type { Audiogram } from './interface/audiogram';
import type { AudiogramDataPoint } from './interface/audiogram';
import {
  frequencyPositions,
  mainFrequencies,
  parseAudiogramData,
} from './interface/audiogram';
import './audiogram-chart-mobile.scss';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
);

/** 오디오그램 표준 — 우측 빨강 / 좌측 파랑 (PC 차트와 동일) */
const RIGHT_COLOR = '#FF5D5D';
const LEFT_COLOR = '#42A5F5';

const BONE_X_OFFSET = 0.22;

const HEARING_LOSS_BANDS = [
  { from: -10, to: 20, color: 'rgba(232, 245, 252, 0.55)' },
  { from: 20, to: 40, color: 'rgba(255, 243, 224, 0.45)' },
  { from: 40, to: 60, color: 'rgba(237, 231, 246, 0.4)' },
  { from: 60, to: 80, color: 'rgba(252, 228, 236, 0.4)' },
  { from: 80, to: 120, color: 'rgba(255, 235, 238, 0.45)' },
  { from: 120, to: 130, color: 'rgba(248, 250, 252, 0.3)' },
];

const hearingBandPlugin = {
  id: 'mobileAudiogramBands',
  beforeDraw: (chart: ChartJS<'line'>) => {
    const {
      ctx,
      chartArea: { top, bottom, left, right },
      scales: { y },
    } = chart;

    HEARING_LOSS_BANDS.forEach(({ from, to, color }) => {
      const yFrom = y.getPixelForValue(from);
      const yTo = y.getPixelForValue(to);
      ctx.fillStyle = color;
      ctx.fillRect(left, yTo, right - left, yFrom - yTo);
    });
  },
};

type AudiogramChartMode = 'puretone' | 'ff';

type AudiogramChartMobileProps = {
  audiogramData: Audiogram | null | undefined;
  /** puretone=착용전 기도·골도, ff=착용후 FF(S/A) */
  mode?: AudiogramChartMode;
};

type EarSide = 'right' | 'left';
type Conduction = 'air' | 'bone';

const FF_UNAIDED_COLOR = LEFT_COLOR; // S — 미착용 (파랑)
const FF_AIDED_COLOR = RIGHT_COLOR; // A — 착용 (빨강)

function buildFfDataset(
  label: string,
  points: AudiogramDataPoint[],
  color: string,
): ChartDataset<'line', AudiogramDataPoint[]> | null {
  if (points.length === 0) {
    return null;
  }
  return {
    label,
    data: points,
    borderColor: color,
    backgroundColor: color,
    pointBackgroundColor: '#FFFFFF',
    pointBorderColor: color,
    pointBorderWidth: 2.5,
    pointStyle: 'circle',
    pointRadius: 5,
    pointHoverRadius: 6,
    borderWidth: 2,
    tension: 0.25,
    fill: false,
    spanGaps: false,
  };
}

function hasPuretoneChartData(audiogram: Audiogram): boolean {
  return (
    parseAudiogramData(audiogram.rClick).length > 0 ||
    parseAudiogramData(audiogram.lClick).length > 0 ||
    parseAudiogramData(audiogram.rShiftClick).length > 0 ||
    parseAudiogramData(audiogram.lShiftClick).length > 0
  );
}

function hasFfChartData(audiogram: Audiogram): boolean {
  return (
    parseAudiogramData(audiogram.lFf).length > 0 ||
    parseAudiogramData(audiogram.rFf).length > 0
  );
}

function offsetPoints(
  points: AudiogramDataPoint[],
  delta: number,
): AudiogramDataPoint[] {
  return points.map((point) => ({ ...point, x: point.x + delta }));
}

function freqLabelFromX(x: number): string {
  const entry = Object.entries(frequencyPositions).find(
    ([, pos]) => Math.abs(pos - x) < 0.01,
  );
  if (!entry) {
    return '';
  }
  const hz = Number.parseInt(entry[0], 10);
  if (hz >= 1000) {
    return `${hz / 1000}k`;
  }
  return String(hz);
}

function buildDataset(
  label: string,
  points: AudiogramDataPoint[],
  ear: EarSide,
  conduction: Conduction,
): ChartDataset<'line', AudiogramDataPoint[]> | null {
  if (points.length === 0) {
    return null;
  }

  const color = ear === 'right' ? RIGHT_COLOR : LEFT_COLOR;
  const isBone = conduction === 'bone';
  const xOffset =
    isBone && ear === 'right'
      ? -BONE_X_OFFSET
      : isBone && ear === 'left'
        ? BONE_X_OFFSET
        : 0;
  const data = xOffset === 0 ? points : offsetPoints(points, xOffset);

  if (isBone) {
    return {
      label,
      data,
      borderColor: color,
      backgroundColor: color,
      pointBackgroundColor: color,
      pointBorderColor: color,
      pointStyle: 'triangle',
      pointRadius: 4.5,
      pointHoverRadius: 5.5,
      pointRotation: ear === 'right' ? 90 : -90,
      borderWidth: 1.5,
      borderDash: [5, 4],
      tension: 0.2,
      fill: false,
      spanGaps: false,
    };
  }

  if (ear === 'right') {
    return {
      label,
      data,
      borderColor: color,
      backgroundColor: color,
      pointBackgroundColor: '#FFFFFF',
      pointBorderColor: color,
      pointBorderWidth: 2.5,
      pointStyle: 'circle',
      pointRadius: 5,
      pointHoverRadius: 6,
      borderWidth: 2,
      tension: 0.25,
      fill: false,
      spanGaps: false,
    };
  }

  return {
    label,
    data,
    borderColor: color,
    backgroundColor: color,
    pointBackgroundColor: color,
    pointBorderColor: color,
    pointStyle: 'cross',
    pointRadius: 6,
    pointHoverRadius: 7,
    borderWidth: 2,
    tension: 0.25,
    fill: false,
    spanGaps: false,
  };
}

/** 내 청력 — 기도·골도(착용전) / FF S·A(착용후) */
function AudiogramChartMobile({
  audiogramData,
  mode = 'puretone',
}: AudiogramChartMobileProps) {
  const showChart = Boolean(
    audiogramData &&
      (mode === 'ff'
        ? hasFfChartData(audiogramData)
        : hasPuretoneChartData(audiogramData)),
  );

  const chartData = useMemo(() => {
    if (!audiogramData) {
      return { datasets: [] };
    }

    const candidates =
      mode === 'ff'
        ? [
            buildFfDataset(
              'FF 미착용',
              parseAudiogramData(audiogramData.lFf),
              FF_UNAIDED_COLOR,
            ),
            buildFfDataset(
              'FF 착용',
              parseAudiogramData(audiogramData.rFf),
              FF_AIDED_COLOR,
            ),
          ]
        : [
            buildDataset(
              '우측 골도',
              parseAudiogramData(audiogramData.rShiftClick),
              'right',
              'bone',
            ),
            buildDataset(
              '좌측 골도',
              parseAudiogramData(audiogramData.lShiftClick),
              'left',
              'bone',
            ),
            buildDataset(
              '우측 기도',
              parseAudiogramData(audiogramData.rClick),
              'right',
              'air',
            ),
            buildDataset(
              '좌측 기도',
              parseAudiogramData(audiogramData.lClick),
              'left',
              'air',
            ),
          ];

    return {
      datasets: candidates.filter(
        (dataset): dataset is ChartDataset<'line', AudiogramDataPoint[]> =>
          dataset != null,
      ),
    };
  }, [audiogramData, mode]);

  const options: ChartOptions<'line'> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 400,
        easing: 'easeOutQuart',
      },
      interaction: {
        mode: 'nearest',
        intersect: true,
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(34, 34, 34, 0.92)',
          titleFont: { size: 12, weight: 'bold' },
          bodyFont: { size: 12 },
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            title: (items) => {
              const x = items[0]?.parsed?.x;
              if (x == null) {
                return '';
              }
              const raw = Object.entries(frequencyPositions).find(
                ([, pos]) => Math.abs(pos - x) < 0.35,
              );
              return raw ? `${raw[0]} Hz` : '';
            },
            label: (item) => {
              const y = item.parsed.y;
              if (y == null) {
                return '';
              }
              return `${item.dataset.label}: ${y} dB`;
            },
          },
        },
      },
      scales: {
        x: {
          type: 'linear',
          position: 'top',
          min: -0.35,
          max: 6.35,
          grid: {
            color: 'rgba(189, 189, 189, 0.35)',
            lineWidth: 1,
          },
          border: { display: false },
          title: {
            display: true,
            text: '주파수 (Hz)',
            color: '#606876',
            font: { size: 11, weight: 'bold' },
            padding: { bottom: 6 },
          },
          ticks: {
            stepSize: 1,
            color: '#9AA3AF',
            font: { size: 10 },
            callback: (value) => {
              const index = Math.round(Number(value));
              return index >= 0 && index < mainFrequencies.length
                ? freqLabelFromX(index)
                : '';
            },
          },
        },
        y: {
          reverse: true,
          min: -10,
          max: 120,
          grid: {
            color: (ctx) =>
              Number(ctx.tick.value) % 20 === 0
                ? 'rgba(189, 189, 189, 0.45)'
                : 'rgba(230, 234, 238, 0.5)',
            lineWidth: 1,
          },
          border: { display: false },
          title: {
            display: true,
            text: '청력 (dB)',
            color: '#606876',
            font: { size: 11, weight: 'bold' },
          },
          ticks: {
            stepSize: 10,
            color: '#9AA3AF',
            font: { size: 10 },
            maxTicksLimit: 14,
          },
        },
      },
    }),
    [],
  );

  if (!showChart) {
    return (
      <p className="audiogram-chart-mobile__empty f-14px lh-140 t-grey t-center">
        {mode === 'ff'
          ? 'FF 검사 데이터가 없습니다.'
          : '기도·골도 청력 데이터가 없습니다.'}
      </p>
    );
  }

  return (
    <div className="audiogram-chart-mobile">
      <div className="audiogram-chart-mobile__canvas">
        <Line
          data={chartData}
          options={options}
          plugins={[hearingBandPlugin]}
        />
      </div>
      {mode === 'ff' ? (
        <>
          <div className="audiogram-chart-mobile__legend" aria-hidden="true">
            <span className="audiogram-chart-mobile__legend-item">
              <span className="audiogram-chart-mobile__symbol audiogram-chart-mobile__symbol--ff-s" />
              미착용
            </span>
            <span className="audiogram-chart-mobile__legend-item">
              <span className="audiogram-chart-mobile__symbol audiogram-chart-mobile__symbol--ff-a" />
              착용
            </span>
          </div>
          <p className="audiogram-chart-mobile__hint f-12px lh-140 t-grey t-center">
            {mainFrequencies.join(' · ')} Hz · FF 검사 · ○ 연결선
          </p>
        </>
      ) : (
        <>
          <div className="audiogram-chart-mobile__legend" aria-hidden="true">
            <span className="audiogram-chart-mobile__legend-item">
              <span className="audiogram-chart-mobile__symbol audiogram-chart-mobile__symbol--right-air" />
              R 기도
            </span>
            <span className="audiogram-chart-mobile__legend-item">
              <span className="audiogram-chart-mobile__symbol audiogram-chart-mobile__symbol--left-air" />
              L 기도
            </span>
            <span className="audiogram-chart-mobile__legend-item">
              <span className="audiogram-chart-mobile__symbol audiogram-chart-mobile__symbol--right-bone" />
              R 골도
            </span>
            <span className="audiogram-chart-mobile__legend-item">
              <span className="audiogram-chart-mobile__symbol audiogram-chart-mobile__symbol--left-bone" />
              L 골도
            </span>
          </div>
          <p className="audiogram-chart-mobile__hint f-12px lh-140 t-grey t-center">
            {mainFrequencies.join(' · ')} Hz · 기도(실선) · 골도(점선)
          </p>
        </>
      )}
    </div>
  );
}

export default AudiogramChartMobile;
