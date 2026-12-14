import { ApexOptions } from 'apexcharts';
import React, { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import type { ExperienceCategorySpendRow } from './experienceDashboardDerived';

const BAR_WIDTH = 70;

interface Props {
  categories: ExperienceCategorySpendRow[];
  /** 지급완료 건은 있으나 과지급 카테고리가 없을 때 메시지 구분 */
  hasCompletedPayments?: boolean;
}

/** 체험 과지급 카테고리 차트 — props 데이터만 사용 (운영 API 미호출) */
const ExperienceCategoryTwoBarChart = ({
  categories,
  hasCompletedPayments = false,
}: Props) => {
  const chartData = useMemo(() => {
    const mats = categories.map((c) => (c.category1?.trim() ? c.category1 : '-'));
    const totalPayment = categories.map((c) => c.totalPaymentCount);
    const totalInitialQty = categories.map((c) => c.totalInitialQty);
    return { mats, totalPayment, totalInitialQty };
  }, [categories]);

  const materials = chartData.mats;
  const barData1 = chartData.totalPayment;
  const barData2 = chartData.totalInitialQty;

  const chartWidth = useMemo(() => {
    const count = materials.length;
    const minWidth = count * BAR_WIDTH;
    return minWidth < 800 ? '100%' : minWidth;
  }, [materials.length]);

  const maxValue = useMemo(() => Math.max(...barData1, ...barData2, 0), [barData1, barData2]);

  const getTickAmount = (max: number) => {
    const candidates = [6, 5, 4, 3];
    const matched = candidates.find((tick) => max % tick === 0);
    return matched ?? 3;
  };

  const getYAxisMax = (value: number) => {
    if (value === 0) return 0;
    const paddingRate = 0.15;
    const paddedValue = value * (1 + paddingRate);
    const digit = Math.pow(10, String(Math.floor(paddedValue)).length - 1);
    return Math.ceil(paddedValue / digit) * digit;
  };

  const formatCategoryLabel = (label?: string, maxLength = 6) => {
    if (!label || label.trim() === '') return '-';
    const regex = new RegExp(`.{1,${maxLength}}`, 'g');
    return label.match(regex) ?? label;
  };

  const yAxisMax = React.useMemo(() => getYAxisMax(maxValue), [maxValue]);

  const tickAmount = useMemo(() => getTickAmount(yAxisMax), [yAxisMax]);

  const chartOptions: ApexOptions = useMemo(
    () => ({
      chart: {
        type: 'bar',
        height: 230,
        toolbar: { show: false },
        zoom: { enabled: false },
        selection: { enabled: false },
      },
      stroke: { width: [0, 0] },
      plotOptions: {
        bar: {
          columnWidth: '40%',
          borderRadius: 4,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'last',
          distributed: false,
        },
      },
      dataLabels: { enabled: false },
      labels: materials,
      xaxis: {
        categories: materials,
        tickPlacement: 'between',
        crosshairs: { show: true, width: '100%' },
        labels: {
          rotate: 0,
          formatter(value: string) {
            if (!value || value.trim() === '') return '-';
            return formatCategoryLabel(value);
          },
          style: {
            fontSize: '13px',
            colors: ['#555555'],
            fontFamily: "'Pretendard', sans-serif",
          },
        },
        tooltip: { enabled: false },
      },
      yaxis: {
        min: 0,
        max: yAxisMax,
        tickAmount,
        labels: {
          formatter(val: number) {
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
      fill: { opacity: [0.85, 0.85] },
      tooltip: {
        shared: true,
        intersect: false,
        y: {
          formatter(val: number) {
            return val.toLocaleString();
          },
        },
      },
      legend: {
        show: false,
        position: 'top',
        horizontalAlign: 'right',
        fontSize: '14px',
        itemMargin: { horizontal: 10, vertical: 5 },
      },
      grid: {
        borderColor: '#D8D8D8',
        row: { colors: ['transparent', 'transparent'], opacity: 0.5 },
      },
    }),
    [materials, yAxisMax, tickAmount],
  );

  const series = [
    {
      name: '누적지급',
      type: 'column' as const,
      data: materials.map((category, i) => ({
        x: category,
        y: barData1[i] ?? 0,
      })),
    },
    {
      name: '초기수량',
      type: 'column' as const,
      data: materials.map((category, i) => ({
        x: category,
        y: barData2[i] ?? 0,
      })),
    },
  ];

  const hasData =
    categories.length > 0 && (barData1.some((v) => v > 0) || barData2.some((v) => v > 0));

  return (
    <div className='mixed-chart-container'>
      <div className='flex_row_between_center'>
        <div className='chart_title'>
          초기수량 대비 <span className='point'>과지급</span> 카테고리
          <span className='ft-13px ml-10px' style={{ color: '#888', fontWeight: 400 }}>
            (체험 · 초기수량 초과 지급 품목)
          </span>
        </div>
        <div className='flex_row_center g-20px'>
          <span className='legend_text bar3'>누적지급</span>
          <span className='legend_text bar1'>초기수량</span>
        </div>
      </div>

      <div className='chart-scroll-wrapper'>
        {hasData ? (
          <ReactApexChart
            options={chartOptions}
            series={series}
            type='bar'
            height={230}
            width={typeof chartWidth === 'number' ? `${chartWidth}px` : chartWidth}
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
            {hasCompletedPayments
              ? '초기수량 대비 과지급된 카테고리가 없습니다.'
              : '지급완료 데이터가 없습니다. 랜딩에서 체험하기를 다시 실행하거나, 자재·구매 요청에서 지급완료 처리 후 확인해 주세요.'}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceCategoryTwoBarChart;
