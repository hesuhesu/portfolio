import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';
import { GetManageAuthMonthlySessionForm } from '../../../interfaces/계정관리';

const LineBarChart2 = ({
  data,
}: {
  data: GetManageAuthMonthlySessionForm[];
}) => {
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

  // API 데이터 → 빠르게 찾기 위한 map
  const dataMap = new Map(data?.map((item) => [item.month, item.userCount]));

  // 1~12월 기준으로 항상 12개 채우기
  const barData: number[] = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    return dataMap.get(month) ?? 0;
  });

  // 최대값 구하기
  const maxValue = Math.max(...barData);

  // y축 최대값 (여유 조금 주기)
  const yMax = maxValue === 0 ? 10 : Math.ceil(maxValue * 1.2);

  // tick 개수 (너무 많지도 적지도 않게)
  const tickAmount = Math.min(yMax, 10);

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
      max: yMax,
      tickAmount: tickAmount,
      forceNiceScale: true,
      labels: {
        formatter: function (val: number) {
          return Math.round(val).toLocaleString(); // 정수 보장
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
      shared: true,
      intersect: false,
      x: {
        show: true,
      },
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

export default LineBarChart2;
