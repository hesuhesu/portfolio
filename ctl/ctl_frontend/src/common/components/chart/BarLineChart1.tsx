import { useMemo, useRef } from 'react';
import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';
import {
  buildChartXAxisLabels,
  getChartXAxisLabelPaddingBottom,
  getResponserBarColumnWidth,
  toDisplayCategories,
} from './chartAxisLabelUtils';
import { useResponserBarChartXAxis } from './useResponserBarChartXAxis';

const DEFAULT_CATEGORIES = [
  '서울청',
  '경인청',
  '부산청',
  '충청청',
  '전남청',
  '경북청',
  '전북청',
  '강원청',
  '제주청',
];
const DEFAULT_MONTHLY_DATA = [
  78.1, 85.6, 82.2, 88.2, 84.6, 81.2, 87.3, 83.6, 80.2,
];
const DEFAULT_CUMULATIVE_DATA = [
  95.2, 102.4, 98.7, 105.3, 101.8, 97.5, 104.1, 100.2, 96.8,
];

type BarLineChart1Props = {
  categories?: string[];
  monthlyData?: number[];
  cumulativeData?: number[];
  monthlySeriesName?: string;
  cumulativeSeriesName?: string;
  chartId?: string;
  height?: number;
  /** 월별 분석 통계와 동일 — 카테고리 수에 따른 가로 스크롤·x축 라벨 hover */
  scrollable?: boolean;
};

const resolveYAxisMax = (values: number[]) => {
  const peak = values.length > 0 ? Math.max(...values, 0) : 0;
  if (peak <= 0) return 120;
  return Math.max(120, Math.ceil(peak / 10) * 10 + 10);
};

const BarLineChart1 = ({
  categories = DEFAULT_CATEGORIES,
  monthlyData = DEFAULT_MONTHLY_DATA,
  cumulativeData = DEFAULT_CUMULATIVE_DATA,
  monthlySeriesName = '4월',
  cumulativeSeriesName = '누계',
  chartId = 'organization-total-score-graph',
  height = 200,
  scrollable = false,
}: BarLineChart1Props) => {
  const chartWrapRef = useRef<HTMLDivElement>(null);

  useResponserBarChartXAxis(chartWrapRef, scrollable ? categories : []);
  const series = useMemo(
    () => [
      {
        name: monthlySeriesName,
        type: 'column' as const,
        data: monthlyData,
      },
      {
        name: cumulativeSeriesName,
        type: 'line' as const,
        data: cumulativeData,
      },
    ],
    [cumulativeData, cumulativeSeriesName, monthlyData, monthlySeriesName],
  );

  const yAxisMax = useMemo(
    () => resolveYAxisMax([...monthlyData, ...cumulativeData]),
    [cumulativeData, monthlyData],
  );

  const options: ApexOptions = useMemo(
    () => ({
      chart: {
        fontFamily: "'Pretendard', sans-serif",
        id: chartId,
        parentHeightOffset: 0,
        offsetX: 0,
        offsetY: 0,
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      states: {
        hover: {
          filter: {
            type: 'none',
          },
        },
        active: {
          filter: {
            type: 'none',
          },
        },
      },
      stroke: {
        width: [0, 2.5],
        curve: 'straight',
      },
      plotOptions: {
        bar: {
          columnWidth: scrollable
            ? getResponserBarColumnWidth(categories.length)
            : '40%',
          borderRadius: 4,
          borderRadiusApplication: 'end',
          dataLabels: {
            position: 'bottom',
          },
        },
      },
      fill: {
        type: ['gradient', 'solid'],
        gradient: {
          type: 'vertical',
          shadeIntensity: 1,
          opacityFrom: 1,
          opacityTo: 1,
          colorStops: [
            {
              offset: 0,
              color: '#FFE1CD',
              opacity: 1,
            },
            {
              offset: 100,
              color: '#FF6501',
              opacity: 1,
            },
          ],
        },
      },
      colors: ['#FF6501', '#4F6BED'],
      dataLabels: {
        enabled: true,
        enabledOnSeries: [0, 1],
        formatter: (val) => `${val}`,
        style: {
          fontSize: '11px',
          fontWeight: 500,
          fontFamily: "'Pretendard', sans-serif",
          colors: ['#FFFFFF', '#4F6BED'],
        },
        background: {
          enabled: false,
        },
        offsetY: -5,
        textAnchor: 'middle',
      },
      markers: {
        size: [0, 3],
        colors: ['#4F6BED'],
        strokeColors: '#4F6BED',
        strokeWidth: 2,
        hover: {
          size: 6,
        },
      },
      xaxis: {
        categories: scrollable ? toDisplayCategories(categories) : categories,
        axisBorder: {
          show: true,
          color: '#A2A2A2',
          offsetX: 0,
          offsetY: 0,
        },
        axisTicks: {
          show: false,
        },
        labels: scrollable
          ? buildChartXAxisLabels(categories)
          : {
              style: {
                colors: '#444444',
                fontWeight: 500,
                fontSize: '12px',
              },
            },
        tooltip: {
          enabled: false,
        },
      },
      yaxis: [
        {
          seriesName: monthlySeriesName,
          min: 0,
          max: yAxisMax,
          show: false,
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
        },
        {
          seriesName: cumulativeSeriesName,
          min: 0,
          max: yAxisMax,
          show: false,
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
        },
      ],
      grid: {
        show: false,
        padding: {
          top: 0,
          bottom: scrollable ? getChartXAxisLabelPaddingBottom(categories) : 0,
          left: 10,
          right: scrollable ? -15 : -10,
        },
      },
      legend: {
        position: 'bottom',
        horizontalAlign: 'center',
        offsetY: 0,
        markers: {
          size: 0,
        },
        formatter: (seriesName, opts) => {
          const seriesType =
            opts.w.config.series[opts.seriesIndex].type ||
            opts.w.config.chart.type;
          const isLine = seriesType === 'line';
          const lineColor = '#4F6BED';
          const barColor = '#FF6501';
          const marker = isLine
            ? `<svg width="26" height="6" viewBox="0 0 26 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 3H25" stroke="${lineColor}" stroke-width="2" stroke-linecap="round"/>
          <circle cx="12.5" cy="3" r="2" fill="${lineColor}" stroke="${lineColor}" stroke-width="2"/>
          </svg>
          `
            : `<span style="display:inline-block; width:14px; height:14px; border-radius:4px; background:${barColor};"></span>`;
          return `<span style="display:inline-flex; align-items:center; gap:10px;">
          ${marker}
          <span style="color:#222222;">${seriesName}</span>
        </span>`;
        },
        itemMargin: {
          horizontal: 12,
          vertical: 0,
        },
        fontSize: '13px',
        fontFamily: "'Pretendard', sans-serif",
        labels: {
          colors: '#222222',
        },
      },
      tooltip: {
        enabled: false,
      },
    }),
    [
      categories,
      chartId,
      cumulativeSeriesName,
      monthlySeriesName,
      scrollable,
      yAxisMax,
    ],
  );

  if (categories.length === 0) {
    return (
      <div
        className='flex_center_center'
        style={{
          width: '100%',
          height: scrollable ? '100%' : height,
          color: '#888',
          fontSize: 14,
        }}
      >
        표시할 데이터가 없습니다.
      </div>
    );
  }

  return (
    <div
      ref={chartWrapRef}
      style={{
        position: 'relative',
        width: '100%',
        height: scrollable ? '100%' : height,
        margin: 0,
        padding: 0,
      }}
      className={`apex-chart-publish1${scrollable ? ' apex-chart-responser-bar' : ''}`}
    >
      <style>{`
        .apex-chart-publish1 .apexcharts-datalabels text,
        .apex-chart-publish1 .apexcharts-datalabel {
          font-size: 11px !important;
          font-weight: 500 !important;
          font-family: 'Pretendard', sans-serif !important;
        }
      `}</style>
      <ReactApexChart
        options={options}
        series={series}
        type='line'
        height={height}
      />
    </div>
  );
};

export default BarLineChart1;
