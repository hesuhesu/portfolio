import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const TwoBarChartPublish = () => {
  // X축 라벨: 자재A부터 자재K까지 (11개)
  const materials: string[] = [
    '자재A',
    '자재B',
    '자재C',
    '자재D',
    '자재E',
    '자재F',
    '자재G',
    '자재H',
    '자재I',
    '자재J',
    '자재K',
  ];

  // 첫 번째 막대 그래프 데이터
  const barData1: number[] = [
    120000, 185000, 95000, 210000, 165000, 135000, 245000, 175000, 195000,
    155000, 225000,
  ];

  // 두 번째 막대 그래프 데이터
  const barData2: number[] = [
    85000, 145000, 110000, 180000, 125000, 95000, 195000, 140000, 165000,
    135000, 185000,
  ];

  // 차트 옵션 설정
  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar',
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
      width: [0, 0],
    },
    plotOptions: {
      bar: {
        columnWidth: '40%', // 막대 너비
        borderRadius: 4, // 막대 border-radius 4px 적용
        borderRadiusApplication: 'end', // 상단에만 border-radius 적용
        borderRadiusWhenStacked: 'last', // 스택된 경우 마지막 막대에만 적용
      },
    },
    dataLabels: {
      enabled: false, // 막대 그래프 위 숫자 비활성화
    },
    labels: materials,
    xaxis: {
      categories: materials,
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
      max: 300000,
      tickAmount: 3, // 0, 100000, 200000, 300000 (총 4개)
      labels: {
        formatter: function (val: number) {
          // 천 단위 구분자 추가
          return val.toLocaleString();
        },
        style: {
          fontSize: '14px',
          colors: ['#555555'],
          fontFamily: "'Pretendard', sans-serif",
        },
      },
    },
    colors: ['#88E1EC', '#FF925D'],
    fill: {
      opacity: [0.85, 0.85],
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
  };

  // 차트 시리즈 데이터 (막대 그래프 2개)
  const series = [
    {
      name: '누적지급',
      type: 'column' as const,
      data: barData1,
    },
    {
      name: '초기수량',
      type: 'column' as const,
      data: barData2,
    },
  ];

  return (
    <div className='mixed-chart-container'>
      {/* 차트 헤더 영역 */}
      <div className='flex_row_between_center'>
        {/* 왼쪽 차트 타이틀 */}
        <div className='chart_title'>
          초기수량 대비 <span className='point'>과요청</span> 카테고리
        </div>

        {/* 오른쪽 커스텀 범례 및 날짜 선택 */}
        <div className='flex_row_center g-20px'>
          {/* 커스텀 범례 */}
          <span className='legend_text bar3'>누적지급</span>
          <span className='legend_text bar1'>초기수량</span>
        </div>
      </div>

      <ReactApexChart
        options={chartOptions}
        series={series}
        type='bar'
        height={230}
        width='100%'
      />
    </div>
  );
};

export default TwoBarChartPublish;
