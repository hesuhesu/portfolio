import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const DonutChart4 = () => {
  const series = [30, 10, 20, 10, 10];

  const labels = ['주 1회 +', '월 2~3회', '월 1회', '분기 1회', '기타'];
  const colors = ['#235A9F', '#0290AF', '#85C952', '#FDC246', '#FF5A34'];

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
          size: '60%',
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
      enabled: true,
      cssClass: 'donut-tooltip',
      y: {
        formatter: (value: number) => `${value}명`,
      },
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
        gap: '40px',
        width: '100%',
        paddingLeft: '13px',
      }}
    >
      {/* 도넛 차트 영역 */}
      <div style={{ position: 'relative', flex: '0 0 auto' }}>
        <ReactApexChart
          options={options}
          series={series}
          type='donut'
          height={100}
          width={100}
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
              fontSize: '13px',
              fontWeight: 600,
              color: '#222222',
            }}
          >
            이용빈도
          </span>
        </div>
      </div>

      {/* 커스텀 범례 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {labels.map((label, index) => (
          <div
            key={label}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '14px',
                minWidth: '14px',
                height: '14px',
                borderRadius: '4px',
                backgroundColor: colors[index],
              }}
            />
            <span
              style={{
                fontSize: '14px',
                whiteSpace: 'nowrap',
                color: '#222222',
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart4;
