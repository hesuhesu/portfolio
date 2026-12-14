import { useMemo, useRef } from 'react';
import ReactApexChart from 'react-apexcharts';
import { buildResponserBarChartOptions } from './responserBarChartOptions';
import { useResponserBarChartXAxis } from './useResponserBarChartXAxis';

const DEFAULT_CATEGORIES = ['4급 관서', '5급 관서', '6급 관서', '별정국'];
const DEFAULT_DATA = [86.6, 72.4, 89.1, 82.2];

type BarChart7Props = {
  categories?: string[];
  data?: number[];
  chartId?: string;
};

const BarChart7 = ({
  categories = DEFAULT_CATEGORIES,
  data = DEFAULT_DATA,
  chartId = 'region-stats-chart',
}: BarChart7Props) => {
  const chartWrapRef = useRef<HTMLDivElement>(null);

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

  const options = useMemo(
    () =>
      buildResponserBarChartOptions(categories, chartId, {
        left: 10,
        right: -15,
      }),
    [categories, chartId],
  );

  useResponserBarChartXAxis(chartWrapRef, categories);

  if (categories.length === 0) {
    return (
      <div
        className='flex_col_center'
        style={{ height: 200, color: '#888', fontSize: 14 }}
      >
        선택된 항목이 없습니다.
      </div>
    );
  }

  return (
    <div
      ref={chartWrapRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        margin: 0,
        padding: 0,
      }}
      className='apex-chart-publish1 apex-chart-responser-bar'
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
        height={200}
      />
    </div>
  );
};

export default BarChart7;
