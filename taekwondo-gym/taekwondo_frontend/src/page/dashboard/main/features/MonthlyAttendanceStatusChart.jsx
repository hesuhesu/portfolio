import ReactApexChart from 'react-apexcharts';
import { useTranslation } from 'react-i18next';

const MonthlyAttendanceStatusChart = ({ b }) => {

  const { t } = useTranslation();

  const isInvalid = !Array.isArray(b);
  
  

  const series = [
    {
      name: 'Inflation',
      data: b?.map((item) => item.MONTHLY_ATT_COUNT),
    },
  ];
  
  const options = {
    legend: {
      show: false,
    },
    chart: {
      height: 270,
      type: 'bar',
      toolbar: { show: false },
    },
    colors: ['#699DFF'],
    plotOptions: {
      bar: {
        distributed: true,
        borderRadius: 8,
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'all',
        columnWidth: '50%',
        dataLabels: {
          position: 'top',
        },
      },
    },
    states: {
      hover: {
        filter: {
          type: 'none',
        },
      },
    },
    dataLabels: {
      enabled: true,
      offsetY: -30,
      style: {
        fontSize: '16px',
        colors: ['#666666'],
        fontWeight: '700',
      },
    },
    xaxis: {
      categories: [
        t('jan'),
        t('feb'),
        t('mar'),
        t('apr'),
        t('may'),
        t('jun'),
        t('jul'),
        t('aug'),
        t('sep'),
        t('oct'),
        t('nov'),
        t('dec'),
      ],
      position: 'bottom',
      axisBorder: {
        show: false, // Hide native solid border
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: true,
        style: {
          colors: ['#666666'],
          fontSize: '16px',
          fontWeight: '700',
        },
      },
      crosshairs: {
        fill: {
          type: 'gradient',
          gradient: {
            colorFrom: '#D3F2FF',
            colorTo: '#D3F2FF',
            stops: [0, 100],
            opacityFrom: 0.4,
            opacityTo: 0.5,
          },
        },
      },
      tooltip: {
        enabled: true,
      },
    },
    yaxis: {
      max: 700,
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: false,
      },
    },
    grid: {
      padding: {
        top: 10,
        bottom: -10,
      },
      show: true,
      borderColor: '#E7EAF3',
      strokeDashArray: 1,
      xaxis: {
        lines: {
          show: false,
        },
      },
    },
    annotations: {
      yaxis: [
        {
          y: 0,
          borderColor: '#E7EAF3',
          strokeDashArray: 5,
          label: {
            text: '',
          },
        },
      ],
    },
    title: {
      text: '',
      floating: false,
      show: false,
      offsetY: 0,
      align: 'center',
      style: {
        color: '#444',
      },
    },
  };

  if (isInvalid) {
    return (
      <div
        style={{
          display: 'flex',
          padding: '50px',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontWeight: 'bold' }}> {t('lodingComment1')} </span>
        <span style={{ fontWeight: 'bold' }}> {t('lodingComment2')} </span>
      </div>
    );
  }

  return (
    <div className="promotion_exam_pass_rate">
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        height={270}
      />
    </div>
  );
};

export default MonthlyAttendanceStatusChart;
