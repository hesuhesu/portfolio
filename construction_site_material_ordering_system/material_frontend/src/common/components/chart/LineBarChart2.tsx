import { ApexOptions } from 'apexcharts';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useMemo, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useGetManagerDashboardMaterialYearSiteId } from '../../../hooks/dashboard/useGetManagerDashboardMaterialYearSiteId';
import { GetAdminDashboardMaterialYearForm } from '../../../interface/dashboard';
import { siteInfo } from '../../state';
import CustomSelect from '../selectbox/CustomSelect';

const LineBarChart2 = ({ dummy }: { dummy?: boolean }) => {
  const site = useAtomValue(siteInfo);
  const [year, setYear] = useState<string>(dayjs().format('YYYY'));

  const { data: getManagerDashboardMaterialYearSiteId } =
    useGetManagerDashboardMaterialYearSiteId({
      year: year,
      siteId: site?.siteId ?? null,
      enabled: !dummy,
    });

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

  const dummyBarData = [
    120000, 180000, 95000, 210000, 160000, 130000, 220000, 175000, 195000,
    150000, 205000, 230000,
  ];

  const dummyLineData = [5, 8, 4, 10, 7, 6, 11, 9, 8, 7, 10, 12];

  const getTickAmount = (yMax: number) => {
    if (yMax <= 0) return 1;

    for (let div = 6; div >= 2; div--) {
      if (yMax % div === 0) {
        return div;
      }
    }

    return 1;
  };

  const { barData, lineData, y1Max, y2Max, y1Tick, y2Tick } = useMemo(() => {
    const bar = Array(12).fill(0);
    const line = Array(12).fill(0);

    if (dummy) {
      for (let i = 0; i < 12; i++) {
        bar[i] = dummyBarData[i] ?? 0;
        line[i] = dummyLineData[i] ?? 0;
      }
    } else {
      getManagerDashboardMaterialYearSiteId?.forEach(
        (item: GetAdminDashboardMaterialYearForm) => {
          const idx = item.targetMonth - 1;
          if (idx < 0 || idx > 11) return;

          bar[idx] = item.totalPaymentAmount ?? 0;
          line[idx] = item.totalRequestCount ?? 0;
        },
      );
    }

    const barMax = Math.max(...bar);
    const lineMax = Math.max(...line);

    const y1Max = barMax === 0 ? 10 : Math.ceil((barMax * 1.1) / 10) * 10;

    const y2Max = lineMax === 0 ? 5 : Math.ceil((lineMax * 1.1) / 1) * 1;

    return {
      barData: bar,
      lineData: line,
      y1Max,
      y2Max,
      y1Tick: getTickAmount(y1Max),
      y2Tick: getTickAmount(y2Max),
    };
  }, [getManagerDashboardMaterialYearSiteId, dummy]);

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
        max: y1Max,
        tickAmount: y1Tick,
        labels: {
          formatter: function (val: number) {
            return Math.round(val).toLocaleString() + ' 원';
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
        max: y2Max,
        tickAmount: y2Tick,
        labels: {
          formatter: function (val: number) {
            return Math.round(val).toLocaleString() + ' 건';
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
          <span className='point'>월별</span> 처리 현황
        </div>

        {/* 오른쪽 커스텀 범례 및 날짜 선택 */}
        <div className='flex_row_center g-20px'>
          {/* 커스텀 범례 */}
          <span className='legend_text bar2'>지급 완료</span>
          <span className='legend_text line2'>요청 건수</span>

          {/* 날짜 선택 */}
          {/* <input className='my_date' /> */}
          {/* <SingleDatepicker
            className='my_date'
            format='year'
            value={year}
            onChange={(date) => setYear(date)}
          /> */}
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

export default LineBarChart2;
