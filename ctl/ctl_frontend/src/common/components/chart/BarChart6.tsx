/**
 * @file 단일 시리즈 막대 차트 (ApexCharts)
 * @usedBy analysis-report Tab2 — 종합점수 집계 (useTotalScoreGraphData → categories/data props)
 * @note 데이터 fetch 없음. 부모 hook이 BarChart6에 props 전달.
 */
import { useMemo } from 'react';
import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const DEFAULT_CATEGORIES = ['누계', '4월'];
const DEFAULT_DATA = [86.6, 72.4];

type BarChart6Props = {
  categories?: string[];
  data?: number[];
  chartId?: string;
  height?: number;
};

const resolveYAxisMax = (values: number[]) => {
  const peak = values.length > 0 ? Math.max(...values, 0) : 0;
  if (peak <= 0) return 120;
  return Math.max(120, Math.ceil(peak / 10) * 10 + 10);
};

const BarChart6 = ({
  categories = DEFAULT_CATEGORIES,
  data = DEFAULT_DATA,
  chartId = 'total-score-graph',
  height = 230,
}: BarChart6Props) => {
  const series = useMemo(
    () => [
      {
        name: '값',
        type: 'column' as const,
        data,
      },
    ],
    [data],
  );

  const yAxisMax = useMemo(() => resolveYAxisMax(data), [data]);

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
        width: 0,
      },
      plotOptions: {
        bar: {
          columnWidth: '40%',
          borderRadius: 4,
          borderRadiusApplication: 'end',
          dataLabels: {
            position: 'top',
          },
        },
      },
      fill: {
        type: 'gradient',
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
      colors: ['#FF6501'],
      dataLabels: {
        enabled: true,
        formatter: (val) => `${val}`,
        style: {
          fontSize: '12px',
          fontWeight: 500,
          fontFamily: "'Pretendard', sans-serif",
          colors: ['#282828'],
        },
        background: {
          enabled: false,
        },
        offsetY: -25,
        textAnchor: 'middle',
      },
      xaxis: {
        categories,
        axisBorder: {
          show: true,
          color: '#A2A2A2',
          offsetX: 0,
          offsetY: 0,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          style: {
            colors: '#444444',
            fontWeight: 700,
            fontSize: '12px',
          },
        },
        tooltip: {
          enabled: false,
        },
      },
      yaxis: {
        min: 0,
        max: yAxisMax,
        show: false,
        labels: { show: false },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      grid: {
        show: false,
        padding: {
          top: 0,
          bottom: 0,
          left: 20,
          right: 20,
        },
      },
      legend: {
        show: false,
      },
      tooltip: {
        enabled: false,
      },
    }),
    [categories, chartId, yAxisMax],
  );

  if (categories.length === 0) {
    return (
      <div
        className='flex_col_center'
        style={{ height, color: '#888', fontSize: 14 }}
      >
        표시할 데이터가 없습니다.
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height,
        margin: 0,
        padding: 0,
      }}
      className='apex-chart-publish1'
    >
      <style>{`
        .apex-chart-publish1 .apexcharts-datalabels text,
        .apex-chart-publish1 .apexcharts-datalabel {
          font-size: 12px !important;
          font-weight: 500 !important;
          font-family: 'Pretendard', sans-serif !important;
        }
      `}</style>
      <ReactApexChart
        options={options}
        series={series}
        type='bar'
        height={height}
      />
    </div>
  );
};

export default BarChart6;
