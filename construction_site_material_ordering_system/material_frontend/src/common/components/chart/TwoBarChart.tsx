import { ApexOptions } from 'apexcharts';
import { useAtomValue } from 'jotai';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useGetManagerDashboardMaterialOverPaymentCategorySiteId } from '../../../hooks/dashboard/useGetManagerDashboardMaterialOverPaymentCategorySiteId';
import { GetManagerDashboardMaterialOverPaymentCategorySiteIdForm } from '../../../interface/dashboard';
import { siteInfo } from '../../state';

interface Props {
  dummy?: boolean;
}

const TwoBarChart: React.FC<Props> = ({ dummy = false }) => {
  const site = useAtomValue(siteInfo);
  const { data: getManagerDashboardMaterialOverPaymentCategorySiteId = [] } =
    useGetManagerDashboardMaterialOverPaymentCategorySiteId(
      site?.siteId ?? null,
    );

  const BAR_WIDTH = 70; // 카테고리 1개당 최소 폭(px)

  const chartWrapperRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      if (chartWrapperRef.current) {
        setContainerWidth(chartWrapperRef.current.offsetWidth);
      }
    };

    updateWidth();

    window.addEventListener('resize', updateWidth);

    return () => {
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const dummyData: GetManagerDashboardMaterialOverPaymentCategorySiteIdForm[] =
    [
      { category1: '자재A', totalPaymentCount: 120000, totalInitialQty: 85000 },
      {
        category1: '자재B',
        totalPaymentCount: 185000,
        totalInitialQty: 145000,
      },
      { category1: '자재C', totalPaymentCount: 95000, totalInitialQty: 110000 },
      {
        category1: '자재D',
        totalPaymentCount: 210000,
        totalInitialQty: 180000,
      },
      {
        category1: '자재E',
        totalPaymentCount: 165000,
        totalInitialQty: 125000,
      },
      { category1: '자재F', totalPaymentCount: 135000, totalInitialQty: 95000 },
      {
        category1: '자재G',
        totalPaymentCount: 245000,
        totalInitialQty: 195000,
      },
      {
        category1: '자재H',
        totalPaymentCount: 175000,
        totalInitialQty: 140000,
      },
      {
        category1: '자재I',
        totalPaymentCount: 195000,
        totalInitialQty: 165000,
      },
      {
        category1: '자재J',
        totalPaymentCount: 155000,
        totalInitialQty: 135000,
      },
      {
        category1: '자재K',
        totalPaymentCount: 225000,
        totalInitialQty: 185000,
      },
    ];
  const dummyChartData = {
    categories: [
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
    ],
    totalPayment: [
      120000, 185000, 95000, 210000, 165000, 135000, 245000, 175000, 195000,
      155000, 225000,
    ],
    totalInitialQty: [
      85000, 145000, 110000, 180000, 125000, 95000, 195000, 140000, 165000,
      135000, 185000,
    ],
  };

  const chartData = useMemo(() => {
    if (dummy) return dummyChartData;

    return {
      categories: getManagerDashboardMaterialOverPaymentCategorySiteId.map(
        (item: GetManagerDashboardMaterialOverPaymentCategorySiteIdForm) =>
          item.category1?.trim() ? item.category1 : '-',
      ),
      totalPayment: getManagerDashboardMaterialOverPaymentCategorySiteId.map(
        (item: GetManagerDashboardMaterialOverPaymentCategorySiteIdForm) =>
          item.totalPaymentCount,
      ),
      totalInitialQty: getManagerDashboardMaterialOverPaymentCategorySiteId.map(
        (item: GetManagerDashboardMaterialOverPaymentCategorySiteIdForm) =>
          item.totalInitialQty,
      ),
    };
  }, [getManagerDashboardMaterialOverPaymentCategorySiteId, dummy]);

  const materials = chartData.categories;
  const barData1 = chartData.totalPayment;
  const barData2 = chartData.totalInitialQty;

  const categoryWidth =
    materials.length > 0 ? containerWidth / materials.length : 0;

  const chartWidth = useMemo(() => {
    const count = materials.length;
    const minWidth = count * BAR_WIDTH;
    return minWidth < 800 ? '100%' : minWidth;
  }, [materials.length]);

  const maxValue = useMemo(() => {
    return Math.max(...barData1, ...barData2, 0);
  }, [barData1, barData2]);

  const getTickAmount = (max: number) => {
    const candidates = [6, 5, 4, 3];

    const matched = candidates.find((tick) => max % tick === 0);

    return matched ?? 3;
  };

  const getYAxisMax = (value: number) => {
    if (value === 0) return 0;

    const paddingRate = 0.15; // 15% 여유
    const paddedValue = value * (1 + paddingRate);

    const digit = Math.pow(10, String(Math.floor(paddedValue)).length - 1);
    return Math.ceil(paddedValue / digit) * digit;
  };

  const formatCategoryLabel = (label?: string, categoryWidth?: number) => {
    if (!label || label.trim() === '') return '-';

    // 짧은 문자열은 항상 한 줄
    if (label.length <= 6) {
      return label;
    }

    // 공간 충분하면 한 줄
    if ((categoryWidth ?? 0) > 100) {
      return label;
    }

    // 좁을 때만 줄바꿈
    const regex = /.{1,6}/g;

    return label.match(regex) ?? label;
  };

  const yAxisMax = React.useMemo(() => {
    return getYAxisMax(maxValue);
  }, [maxValue]);

  const tickAmount = useMemo(() => {
    return getTickAmount(yAxisMax);
  }, [yAxisMax]);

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
        columnWidth: '40%', // 40 → 60 (hit area 확보)
        borderRadius: 4,
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'last',
        distributed: false,
      },
    },
    dataLabels: {
      enabled: false, // 막대 그래프 위 숫자 비활성화
    },
    labels: materials,
    xaxis: {
      categories: materials,
      tickPlacement: 'between', // ⭐ 핵심
      crosshairs: {
        show: true,
        width: '100%',
      },
      labels: {
        rotate: 0,
        formatter: (value: string) => {
          return formatCategoryLabel(value, categoryWidth);
        },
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
      max: yAxisMax,
      tickAmount: tickAmount,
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
      shared: true,
      intersect: false,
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
      data: materials.map((category: any, i: number) => ({
        x: category,
        y: barData1[i] ?? 0,
      })),
    },
    {
      name: '초기수량',
      type: 'column' as const,
      data: materials.map((category: any, i: number) => ({
        x: category,
        y: barData2[i] ?? 0,
      })),
    },
  ];

  const hasData =
    dummy ||
    (getManagerDashboardMaterialOverPaymentCategorySiteId?.length > 0 &&
      (barData1.some((v: any) => v > 0) || barData2.some((v: any) => v > 0)));

  return (
    <div className='mixed-chart-container'>
      {/* 차트 헤더 영역 */}
      <div className='flex_row_between_center'>
        {/* 왼쪽 차트 타이틀 */}
        <div className='chart_title'>
          초기수량 대비 <span className='point'>과지급</span> 카테고리
        </div>

        {/* 오른쪽 커스텀 범례 및 날짜 선택 */}
        <div className='flex_row_center g-20px'>
          {/* 커스텀 범례 */}
          <span className='legend_text bar3'>누적지급</span>
          <span className='legend_text bar1'>초기수량</span>
        </div>
      </div>

      <div className='chart-scroll-wrapper' ref={chartWrapperRef}>
        {hasData ? (
          <ReactApexChart
            options={chartOptions}
            series={series}
            type='bar'
            height={230}
            width={
              typeof chartWidth === 'number' ? `${chartWidth}px` : chartWidth
            }
          />
        ) : (
          <div
            style={{
              height: 230,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#999',
              fontSize: '14px',
            }}
          >
            데이터가 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

export default TwoBarChart;
