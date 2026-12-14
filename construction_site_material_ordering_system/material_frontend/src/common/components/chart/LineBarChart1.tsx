import { ApexOptions } from 'apexcharts';
import dayjs from 'dayjs';
import { useMemo, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useGetAdminDashboardMemberYear } from '../../../hooks/dashboard/useGetAdminDashboardMemberYear';
import { GetAdminDashboardMemberYearForm } from '../../../interface/dashboard';
import CustomSelect from '../selectbox/CustomSelect';

const LineBarChart1 = ({ dummy }: { dummy?: boolean }) => {
  const [year, setYear] = useState<string>(dayjs().format('YYYY'));

  const { data: getAdminDashboardMemberYear } = useGetAdminDashboardMemberYear(
    Number(year),
    { enabled: !dummy },
  );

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

  const getTickAmount = (yMax: number) => {
    if (yMax <= 0) return 1;

    for (let div = 6; div >= 2; div--) {
      if (yMax % div === 0) {
        return div;
      }
    }

    return 1;
  };

  const { barData, lineData, yMax, tickAmount } = useMemo(() => {
    const bar = Array(12).fill(0);
    const line = Array(12).fill(0);

    getAdminDashboardMemberYear?.forEach(
      (item: GetAdminDashboardMemberYearForm) => {
        const idx = item.targetMonth - 1;
        if (idx < 0 || idx > 11) return;

        bar[idx] = item.activeMemberCount ?? 0;
        line[idx] = item.totalMemberCount ?? 0;
      },
    );

    const maxValue = Math.max(...bar, ...line);

    // yMax는 기존 로직 그대로 사용
    const yAxisMax =
      maxValue === 0 ? 10 : Math.ceil((maxValue * 1.1) / 10) * 10;

    return {
      barData: bar,
      lineData: line,
      yMax: yAxisMax,
      tickAmount: getTickAmount(yAxisMax),
    };
  }, [getAdminDashboardMemberYear, dummy]);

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
        return Math.round(val).toLocaleString();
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
      max: yMax,
      tickAmount: tickAmount,
      labels: {
        formatter: function (val: number) {
          return Math.round(val).toLocaleString();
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
          return Math.round(val).toLocaleString();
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

  const currentYear = dayjs().year();

  const yearOptions = Array.from({ length: 50 }, (_, i) => {
    const year = currentYear - i;
    return {
      label: String(year),
      value: String(year),
    };
  });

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
          {/* <input type='month' className='my_date' /> */}
          <CustomSelect
            onSelect={(date) => setYear(date)}
            defaultValue={dayjs().format('YYYY')}
            options={yearOptions}
            className='w-100px'
          />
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

export default LineBarChart1;
