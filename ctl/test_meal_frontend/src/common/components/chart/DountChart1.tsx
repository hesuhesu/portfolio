import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

type DonutChart1Props = {
  score?: number;
};

const DonutChart1 = ({ score = 0 }: DonutChart1Props) => {
  const safeScore = Number.isFinite(score)
    ? Math.max(0, Math.min(100, score))
    : 0;
  const maxScore = 100;

  const series = [safeScore, maxScore - safeScore];

  const options: ApexOptions = {
    chart: {
      type: 'donut',
      id: 'custom-donut-chart',
      fontFamily: 'Pretendard, sans-serif',
    },
    labels: ['만족도', '나머지'],
    colors: ['#FF0D01', '#E8E9EE'],
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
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
    <div style={{ position: 'relative', width: '100%' }}>
      <ReactApexChart
        key={safeScore}
        options={options}
        series={series}
        type='donut'
        height={160}
        width='100%'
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
        <div>
          <span
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#000000',
            }}
          >
            {safeScore}
          </span>
        </div>
        <div
          style={{
            fontSize: '14px',
            fontWeight: 400,
            color: '#000000',
            marginTop: '6px',
          }}
        >
          /{maxScore}점
        </div>
      </div>
    </div>
  );
};

export default DonutChart1;
