import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const DEFAULT_LABELS = ['매우만족', '만족', '보통', '불만', '매우불만'];
const DEFAULT_SERIES = [38, 34, 18, 7, 3];
const DEFAULT_COLORS = ['#0071FF', '#235A9F', '#85C952', '#FF5A34', '#E8495A'];

type DonutChart5Props = {
  labels?: string[];
  series?: number[];
  colors?: string[];
};

const DonutChart5 = ({
  labels = DEFAULT_LABELS,
  series = DEFAULT_SERIES,
  colors = DEFAULT_COLORS,
}: DonutChart5Props) => {
  const options: ApexOptions = {
    chart: {
      type: 'donut',
      id: 'custom-donut-chart',
      fontFamily: 'Pretendard, sans-serif',
    },
    labels: labels,
    colors: colors,
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
          labels: {
            show: false,
          },
        },
      },
    },
    dataLabels: {
      enabled: false,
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
        flexDirection: 'column',
        gap: '30px',
        width: '100%',
      }}
    >
      {/* 도넛 차트 영역 */}
      <div style={{ position: 'relative', flex: '0 0 auto' }}>
        <ReactApexChart
          options={options}
          series={series}
          type='donut'
          height={160}
          width={160}
        />
        {/* 가운데 커스텀 텍스트 */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontSize: '18px',
              fontWeight: 600,
              color: '#222222',
            }}
          >
            NPS
          </span>
        </div>
      </div>

      {/* 커스텀 범례 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '100%',
        }}
      >
        {labels.map((label, index) => (
          <div className='flex_row_between_center' key={label}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  display: 'inline-block',
                  width: '18px',
                  minWidth: '18px',
                  height: '18px',
                  borderRadius: '4px',
                  backgroundColor: colors[index],
                }}
              />
              <span
                style={{
                  fontSize: '16px',
                  whiteSpace: 'nowrap',
                  color: '#222222',
                }}
              >
                {label}
              </span>
            </div>
            <span className='f-14px t-right t-222'>
              <b className='f-700 f-16px t-222'>{series[index]}</b>%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart5;
