import { ApexOptions } from 'apexcharts';
import { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import {
  buildHorizontalSatisfactionBarGradientFill,
  buildSatisfactionAxisBorder,
  computeSatisfactionScoreAxisRange,
  SATISFACTION_BAR_GRADIENT_AMBER,
  type SatisfactionBarGradientColors,
} from './satisfactionBarChartAxisUtils';

type BarChart2Props = {
  categories?: string[];
  data?: number[];
  /** BarChartPublish2 — offset 0 연한색(from) / offset 20 진한색(to) */
  gradientColors?: SatisfactionBarGradientColors;
};

const DEFAULT_CATEGORIES = [
  '서울',
  '경인',
  '부산',
  '충청',
  '전남',
  '전북',
  '경북',
  '경남',
  '제주',
];

const DEFAULT_DATA = [82.3, 90.4, 88.8, 86.4, 86.8, 86.4, 84.8, 84.4, 82.8];

const BarChart2 = ({
  categories = DEFAULT_CATEGORIES,
  data = DEFAULT_DATA,
  gradientColors = SATISFACTION_BAR_GRADIENT_AMBER,
}: BarChart2Props) => {
  const xAxisRange = useMemo(
    () => computeSatisfactionScoreAxisRange(data, { min: 70, max: 100 }),
    [data],
  );

  // const gradientOffset = useMemo(
  //   () => computeSatisfactionBarGradientOffset(xAxisRange.min, xAxisRange.max),
  //   [xAxisRange.max, xAxisRange.min],
  // );

  const barGradientFill = useMemo(
    () => buildHorizontalSatisfactionBarGradientFill(gradientColors),
    [gradientColors],
  );

  const series = useMemo(
    () => [
      {
        name: '값',
        data,
      },
    ],
    [data],
  );

  // BarChartPublish2 plotOptions·fill 과 동일 (stroke/plotShapes 제외 시 gradient 렌더 정상)
  const options: ApexOptions = useMemo(
    () => ({
      chart: {
        type: 'bar',
        height: 310,
        width: '100%',
        parentHeightOffset: 0,
        offsetY: 0,
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
        fontFamily: 'Pretendard, sans-serif',
      },
      plotOptions: {
        bar: {
          horizontal: true,
          borderRadius: 4,
          borderRadiusApplication: 'end',
          barHeight: '60%',
          dataLabels: {
            position: 'top',
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: (val: number) => val.toFixed(1),
        offsetX: 5,
        textAnchor: 'start',
        style: {
          fontSize: '12px',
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
        min: xAxisRange.min,
        max: xAxisRange.max,
        tickAmount: 3,
        labels: {
          style: {
            fontSize: '12px',
            colors: '#4C4C5C',
          },
          formatter: (val: string) => Number(val).toFixed(0),
        },
        axisBorder: buildSatisfactionAxisBorder(),
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: {
          style: {
            fontSize: '12px',
            colors: '#444444',
          },
          offsetX: -5,
        },
        axisBorder: buildSatisfactionAxisBorder(),
        axisTicks: {
          show: false,
        },
      },
      grid: {
        show: true,
        borderColor: '#E6E6E6',
        strokeDashArray: 4,
        yaxis: {
          lines: {
            show: false,
          },
        },
        xaxis: {
          lines: {
            show: true,
          },
        },
        padding: {
          top: 0,
          right: 40,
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
    }),
    [barGradientFill, categories, xAxisRange.max, xAxisRange.min],
  );

  return (
    <div style={{ width: '100%', height: 310 }} className='bar-chart-publish-2'>
      <style>{`
        .bar-chart-publish-2 .apexcharts-datalabel,
        .bar-chart-publish-2 .apexcharts-data-labels text,
        .bar-chart-publish-2 text.apexcharts-text.apexcharts-datalabel {
          font-size: 12px !important;
        }
      `}</style>
      <ReactApexChart
        options={options}
        series={series}
        type='bar'
        height={310}
        width='100%'
      />
    </div>
  );
};

export default BarChart2;
