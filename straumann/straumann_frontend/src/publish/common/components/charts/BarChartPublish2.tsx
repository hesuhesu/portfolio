import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const BarChartPublish2 = () => {
  // 더미 데이터 생성
  const months: string[] = [
    '1월',
    '2월',
    '3월',
    '4월',
    '5월',
    '6월',
    '7월',
    '8월',
    '9월',
    '10월',
    '11월',
    '12월',
  ];

  // 막대 그래프 데이터 (실수 더미 데이터)
  const barData: number[] = [
    8000, 5000, 3000, 7000, 1000, 8000, 9000, 5000, 3000, 4000, 7000, 9000,
  ];

  // 차트 옵션 설정
  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 280,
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
    labels: months,
    xaxis: {
      categories: months,
      labels: {
        style: {
          fontSize: '10px',
          colors: ['#444444'],
          fontFamily: "'Pretendard', sans-serif",
        },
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
      name: '이용자 수',
      data: barData,
    },
  ];

  return (
    <div className='chart_wrap'>
      <ReactApexChart
        options={chartOptions}
        series={series}
        type='bar'
        height={280}
        width='100%'
      />
    </div>
  );
};

export default BarChartPublish2;
