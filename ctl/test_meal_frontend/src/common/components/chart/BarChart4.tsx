import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const RANK_CATEGORIES = ['1위', '2위', '3위', '4위', '5위'];
const DEFAULT_Y_AXIS_MAX = 10;

type BarChart4Props = {
  data?: number[];
  yAxisMax?: number;
};

const BarChart4 = ({
  data = [],
  yAxisMax = DEFAULT_Y_AXIS_MAX,
}: BarChart4Props) => {
  const chartData = data.length ? data : [0, 0, 0, 0, 0];

  const series = [
    {
      name: '값',
      data: chartData,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: 210,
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
        borderRadius: 4,
        borderRadiusApplication: 'end',
        columnWidth: '35%',
        dataLabels: {
          position: 'top',
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number) => val.toFixed(0),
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
    fill: {
      type: 'gradient',
      gradient: {
        type: 'vertical',
        shadeIntensity: 0,
        opacityFrom: 1,
        opacityTo: 1,
        colorStops: [
          {
            offset: 0,
            color: '#91C2FF',
            opacity: 1,
          },
          {
            offset: 100,
            color: '#235A9F',
            opacity: 1,
          },
        ],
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
    xaxis: {
      categories: RANK_CATEGORIES,
      labels: {
        style: {
          fontSize: '12px',
          fontWeight: 500,
          colors: '#444444',
        },
      },
      axisBorder: {
        show: true,
        color: '#A2A2A2',
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      max: yAxisMax,
      tickAmount: 5,
      labels: {
        style: {
          fontSize: '12px',
          colors: '#4C4C5C',
        },
        formatter: (val: number) => val.toFixed(0),
        offsetX: -5,
      },
      axisBorder: {
        show: true,
        color: '#A2A2A2',
      },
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

export default BarChart4;
