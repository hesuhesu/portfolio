import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';
import { GetDashboardPurchaseForm } from '../../../interfaces/대시보드';

const BarChart1 = ({ data }: { data: GetDashboardPurchaseForm[] }) => {
  // 더미 데이터 생성
  const product: string[] = data?.map((item) => item.description);

  // 막대 그래프 데이터 (실수 더미 데이터)
  const barData: number[] = data?.map((item) => item.netPrice);

  const getNiceStep = (max: number, tickCount = 5) => {
    const roughStep = max / tickCount;
    const pow = Math.pow(10, Math.floor(Math.log10(roughStep)));
    const digit = roughStep / pow;

    let niceDigit;
    if (digit <= 1) niceDigit = 1;
    else if (digit <= 2) niceDigit = 2;
    else if (digit <= 5) niceDigit = 5;
    else niceDigit = 10;

    return niceDigit * pow;
  };

  const maxValue = Math.max(...barData, 0);

  const step = getNiceStep(maxValue, 5);

  // 마지막 눈금 (최대값 이상으로 맞춤)
  const yMax = Math.ceil(maxValue / step) * step;

  // 눈금 개수
  const tickAmount = yMax / step;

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
      max: yMax,
      tickAmount: tickAmount,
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
      shared: true,
      intersect: false, // 👈 핵심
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

export default BarChart1;
