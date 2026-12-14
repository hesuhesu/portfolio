import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const BarChartPublish1 = () => {
  // 더미 데이터 생성
  const product: string[] = [
    'BLT Surgical Kit',
    'RC Cover Screw 4.5',
    'TL Ø4.1×10',
    'RC Ti-Base',
    'RC Heal Cap 4.5',
    'BLT Ø4.1×10',
    'BLT Ø3.3×10',
    'RC Angled 15°',
    'Pro Arch MUA 20°',
  ];

  // 막대 그래프 데이터 (실수 더미 데이터)
  const barData: number[] = [
    8000, 5000, 3000, 7000, 1000, 8000, 9000, 5000, 3000,
  ];

  // 차트 옵션 설정
  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 445,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      selection: {
        enabled: false,
      },
    },
    stroke: {
      width: [0],
    },
    plotOptions: {
      bar: {
        columnWidth: '35%',
        borderRadius: 3,
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'last',
      },
    },
    dataLabels: {
      enabled: false,
    },
    labels: product,
    xaxis: {
      categories: product,
      labels: {
        style: {
          fontSize: '10px',
          colors: ['#444444'],
          fontFamily: "'Pretendard', sans-serif",
        },
        rotate: 0,
        rotateAlways: false,
        trim: true,
        hideOverlappingLabels: false,
      },
      tooltip: {
        enabled: false,
      },
    },
    yaxis: {
      min: 0,
      max: 10000,
      tickAmount: 10,
      labels: {
        formatter: function (val: number) {
          return val.toLocaleString();
        },
        style: {
          fontSize: '12px',
          colors: ['#444444'],
          fontFamily: "'Pretendard', sans-serif",
        },
      },
    },
    colors: ['#2157F8'],
    fill: {
      opacity: [1],
    },
    tooltip: {
      y: {
        formatter: function (val: number) {
          return val.toLocaleString();
        },
      },
    },
    legend: {
      show: false,
    },
    grid: {
      borderColor: '#EEEEEE',
      row: {
        colors: ['transparent', 'transparent'],
        opacity: 1,
      },
    },
  };

  // 차트 시리즈 데이터
  const series = [
    {
      name: '금액',
      data: barData,
    },
  ];

  return (
    <div className='chart_wrap w-50'>
      <ReactApexChart
        options={chartOptions}
        series={series}
        type='bar'
        height={445}
        width='100%'
      />
    </div>
  );
};

export default BarChartPublish1;
