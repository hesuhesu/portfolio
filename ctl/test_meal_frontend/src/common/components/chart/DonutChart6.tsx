import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';
import { formatNumberComma } from '../../utils/format';

export type DonutChart6Item = {
  label: string;
  value: number;
  color: string;
};

type DonutChart6Props = {
  items: DonutChart6Item[];
};

const DonutChart6 = ({ items }: DonutChart6Props) => {
  const series = items.map((item) => item.value);
  const labels = items.map((item) => item.label);
  const colors = items.map((item) => item.color);
  const chartKey = items
    .map((item) => `${item.label}:${item.value}:${item.color}`)
    .join('|');

  const options: ApexOptions = {
    chart: {
      type: 'donut',
      id: 'custom-donut-chart',
      fontFamily: 'Pretendard, sans-serif',
    },
    labels,
    colors,
    plotOptions: {
      pie: {
        donut: {
          size: '50%',
          labels: {
            show: false,
          },
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (_val, opts) => {
        const count = Number(opts.w.config.series[opts.seriesIndex] ?? 0);
        return `${formatNumberComma(count)}개`;
      },
      style: {
        fontSize: '12px',
        fontWeight: 400,
        fontFamily: 'Pretendard, sans-serif',
        colors: ['#FFFFFF'],
      },
      dropShadow: {
        enabled: false,
      },
    },
    stroke: {
      show: false,
    },
    legend: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
    states: {
      hover: {
        filter: {
          type: 'none',
        },
      },
    },
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '40px',
        width: '100%',
      }}
      className='apex-donut-publish6'
    >
      <style>{`
        .apex-donut-publish6 .apexcharts-datalabels text,
        .apex-donut-publish6 .apexcharts-datalabel {
          font-size: 12px !important;
          font-weight: 400 !important;
          font-family: 'Pretendard', sans-serif !important;
          fill: #FFFFFF !important;
        }
      `}</style>

      <div style={{ position: 'relative', flex: '0 0 auto' }}>
        <ReactApexChart
          key={chartKey}
          options={options}
          series={series}
          type='donut'
          height={184}
          width={184}
        />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '30px',
        }}
      >
        {items.map((item) => (
          <div
            key={item.label}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '14px',
                minWidth: '14px',
                height: '14px',
                borderRadius: '4px',
                backgroundColor: item.color,
              }}
            />
            <span
              style={{
                fontSize: '14px',
                whiteSpace: 'nowrap',
                color: '#222222',
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart6;
