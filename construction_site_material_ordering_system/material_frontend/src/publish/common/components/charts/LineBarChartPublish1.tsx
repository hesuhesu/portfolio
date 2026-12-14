import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const LineBarChartPublish1 = () => {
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
  const barData: number[] = [45, 67, 89, 54, 78, 92, 65, 88, 73, 81, 95, 59];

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
        columnWidth: '30%', // 막대 너비
        borderRadius: 4, // 막대 border-radius 4px 적용
        borderRadiusApplication: 'end', // 상단에만 border-radius 적용
        borderRadiusWhenStacked: 'last', // 스택된 경우 마지막 막대에만 적용
      },
    },
    dataLabels: {
      enabled: true,
      enabledOnSeries: [0], // 막대 그래프(첫 번째 시리즈)에만 데이터 라벨 표시
      formatter: function (val: number) {
        return val.toFixed(0); // 소수점 첫째 자리까지 표시
      },
      offsetY: -20,
      style: {
        fontSize: '15px',
        colors: ['#555555'],
        fontWeight: '400',
        fontFamily: "'Pretendard', sans-serif",
      },
      background: {
        enabled: false,
        borderRadius: 0,
        borderWidth: 0,
        borderColor: 'transparent',
        opacity: 0,
      },
      dropShadow: {
        enabled: false,
      },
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
        enabled: false, // x축 툴팁 비활성화
      },
    },
    yaxis: {
      min: 0,
      max: 120,
      tickAmount: 6, // 0, 20, 40, 60, 80, 100, 120 (총 7개)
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
    colors: ['#FF925D', '#2C8BFF'],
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
      size: 6,
      strokeWidth: 0,
      hover: {
        size: 8,
      },
    },
  };

  // 차트 시리즈 데이터
  const series = [
    {
      name: 'Active 회원',
      type: 'column' as const,
      data: barData,
    },
    {
      name: '신규회원',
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
          <span className='legend_text line1'>신규회원</span>
          <span className='legend_text bar1'>Active 회원</span>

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

export default LineBarChartPublish1;
