import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const LineBarChartPublish2 = () => {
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
    1200000, 1850000, 2400000, 1500000, 2100000, 2800000, 1700000, 2350000,
    1950000, 2200000, 2600000, 1600000,
  ];

  // 꺾은선 그래프 데이터 (실수 더미 데이터)
  const lineData: number[] = [38, 52, 74, 48, 69, 85, 58, 79, 64, 72, 88, 51];

  // 차트 옵션 설정
  const chartOptions: ApexOptions = {
    chart: {
      type: 'line',
      height: 230,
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
      width: [0, 3],
    },
    plotOptions: {
      bar: {
        columnWidth: '45%',
        borderRadius: 4,
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'last',
      },
    },
    dataLabels: {
      enabled: false, // 막대 그래프 위의 값 숫자 없애기
    },
    labels: months,
    xaxis: {
      categories: months,
      labels: {
        style: {
          fontSize: '13px',
          colors: ['#555555'],
          fontFamily: "'Pretendard', sans-serif",
        },
      },
      tooltip: {
        enabled: false,
      },
    },
    yaxis: [
      {
        // 왼쪽 y축 (막대 그래프용)
        min: 0,
        max: 3000000,
        tickAmount: 6,
        labels: {
          formatter: function (val: number) {
            return val.toLocaleString();
          },
          style: {
            fontSize: '14px',
            colors: ['#555555'],
            fontFamily: "'Pretendard', sans-serif",
          },
        },
      },
      {
        // 오른쪽 y축 (꺾은선 그래프용)
        opposite: true,
        min: 0,
        max: 150,
        tickAmount: 3,
        labels: {
          formatter: function (val: number) {
            return val.toFixed(0);
          },
          style: {
            fontSize: '14px',
            colors: ['#555555'],
            fontFamily: "'Pretendard', sans-serif",
          },
        },
      },
    ],
    colors: ['#2C8BFF', '#FC9703'],
    fill: {
      opacity: [0.85, 1],
    },
    tooltip: {
      y: {
        formatter: function (val: number) {
          return val.toFixed(1);
        },
      },
    },
    legend: {
      show: false,
      position: 'top',
      horizontalAlign: 'right',
      fontSize: '14px',
      itemMargin: {
        horizontal: 10,
        vertical: 5,
      },
    },
    grid: {
      borderColor: '#D8D8D8',
      row: {
        colors: ['transparent', 'transparent'],
        opacity: 0.5,
      },
    },
    markers: {
      size: 4,
      strokeWidth: 0,
      hover: {
        size: 4,
      },
    },
  };

  // 차트 시리즈 데이터
  const series = [
    {
      name: '지급 완료',
      type: 'column' as const,
      data: barData,
    },
    {
      name: '요청 건수',
      type: 'line' as const,
      data: lineData,
    },
  ];

  return (
    <div className='mixed-chart-container'>
      {/* 차트 헤더 영역 */}
      <div className='flex_row_between_center'>
        {/* 왼쪽 차트 타이틀 */}
        <div className='chart_title'>
          <span className='point'>월별</span> 회원 현황
        </div>

        {/* 오른쪽 커스텀 범례 및 날짜 선택 */}
        <div className='flex_row_center g-20px'>
          {/* 커스텀 범례 */}
          <span className='legend_text bar2'>지급 완료</span>
          <span className='legend_text line2'>요청 건수</span>

          {/* 날짜 선택 */}
          <input type='month' className='my_date' />
        </div>
      </div>

      <ReactApexChart
        options={chartOptions}
        series={series}
        type='line'
        height={230}
        width='100%'
      />
    </div>
  );
};

export default LineBarChartPublish2;
