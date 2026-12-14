import { ApexOptions } from 'apexcharts';
import { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import {
  buildVerticalSatisfactionBarGradientFill,
  buildSatisfactionAxisBorder,
  computeSatisfactionBarGradientOffset,
  computeSatisfactionScoreAxisRange,
  SATISFACTION_BAR_GRADIENT_ORANGE,
  SATISFACTION_BAR_CHART_STROKE,
  SATISFACTION_BAR_PLOT_SHAPES,
  type SatisfactionBarGradientColors,
} from './satisfactionBarChartAxisUtils';

type BarChart1Props = {
  categories?: string[];
  data?: number[];
  /** 세로 막대 그라데이션 — 위 연한색(from) / 아래 진한색(to) */
  gradientColors?: SatisfactionBarGradientColors;
};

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

const DEFAULT_DATA = [84.1, 86.6, 83.2, 87.2, 86.6, 83.2, 87.3, 85.6, 84.2];

const BarChart1 = ({
  categories = DEFAULT_CATEGORIES,
  data = DEFAULT_DATA,
  gradientColors = SATISFACTION_BAR_GRADIENT_ORANGE,
}: BarChart1Props) => {
  const yAxisRange = useMemo(
    () => computeSatisfactionScoreAxisRange(data, { min: 70, max: 95 }),
    [data],
  );

  const gradientOffset = useMemo(
    () => computeSatisfactionBarGradientOffset(yAxisRange.min, yAxisRange.max),
    [yAxisRange.max, yAxisRange.min],
  );

  const barGradientFill = useMemo(
    () =>
      buildVerticalSatisfactionBarGradientFill(gradientColors, gradientOffset),
    [gradientColors, gradientOffset],
  );

  const series = [
    {
      name: '값',
      data,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: 210,
      width: '100%',
      parentHeightOffset: 0,
      offsetX: 0,
      offsetY: 0,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      fontFamily: 'Pretendard, sans-serif',
    },
    stroke: SATISFACTION_BAR_CHART_STROKE,
    plotOptions: {
      bar: {
        borderRadius: 4,
        borderRadiusApplication: 'end',
        ...SATISFACTION_BAR_PLOT_SHAPES,
        columnWidth: '35%',
        dataLabels: {
          position: 'top',
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number) => val.toFixed(1),
      offsetY: -25,
      style: {
        fontSize: '12px',
        fontWeight: 500,
        colors: ['#222222'],
        fontFamily: 'Pretendard, sans-serif',
      },
      background: {
        enabled: false,
      },
    },
    fill: barGradientFill,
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
    xaxis: {
      categories,
      labels: {
        style: {
          fontSize: '12px',
          colors: '#444444',
        },
      },
      axisBorder: buildSatisfactionAxisBorder(),
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      min: yAxisRange.min,
      max: yAxisRange.max,
      forceNiceScale: false,
      tickAmount: 5,
      labels: {
        style: {
          fontSize: '12px',
          colors: '#4C4C5C',
        },
        formatter: (val: number) => val.toFixed(0),
        offsetX: -5,
      },
      axisBorder: buildSatisfactionAxisBorder(),
    },
    grid: {
      borderColor: '#E6E6E6',
      strokeDashArray: 4,
      yaxis: {
        lines: {
          show: true,
        },
      },
      xaxis: {
        lines: {
          show: false,
        },
      },
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
    },
    tooltip: {
      enabled: false,
    },
    legend: {
      show: false,
    },
  };

  return (
    <div style={{ width: '100%', height: 210 }} className='bar-chart-publish-1'>
      <style>{`
        .bar-chart-publish-1 .apexcharts-datalabel,
        .bar-chart-publish-1 .apexcharts-data-labels text,
        .bar-chart-publish-1 text.apexcharts-text.apexcharts-datalabel {
          font-size: 12px !important;
          font-weight: 500 !important;
        }
        /* 막대 하단이 X축 선 아래로 1~2px 튀어나오는 렌더링 보정 */
        .bar-chart-publish-1 .apexcharts-inner {
          clip-path: inset(0 0 2px 0);
        }
      `}</style>
      <ReactApexChart
        options={options}
        series={series}
        type='bar'
        height={210}
        width='100%'
      />
    </div>
  );
};

export default BarChart1;
