import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { useTranslation } from 'react-i18next';

const PassingExaminationChart = ({ a }) => {
  const chartRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (!Array.isArray(a) || a.length < 3) return;

    const rawData = [
  [
    Number(a?.[0]?.PASS_OK_COUNT) || 0,
    Number(a?.[1]?.PASS_OK_COUNT) || 0,
    Number(a?.[2]?.PASS_OK_COUNT) || 0,
  ].map((v) => (v === 0 ? '-' : v)),
  [
    Number(a?.[0]?.PASS_NO_COUNT) || 0,
    Number(a?.[1]?.PASS_NO_COUNT) || 0,
    Number(a?.[2]?.PASS_NO_COUNT) || 0,
  ].map((v) => (v === 0 ? '-' : v)),
];

    const myChart = echarts.init(chartRef.current);

    const option = {
      title: {
        text: t('recent3MonthsPassStatus'),
        left: 'left',
        top: 0,
        textStyle: {
          fontSize: 20,
          fontWeight: '700',
          color: '#010101',
          fontFamily: 'Pretendard, sans-serif',
        },
      },
      legend: {
        data: [t('pass'), t('fail')],
        selectedMode: false,
        orient: 'horizontal',
        top: 0,
        right: 0,
        itemGap: 20,
        textStyle: {
          color: '#666666',
          fontSize: 16,
          fontWeight: '700',
        },
        icon: 'circle',
        itemStyle: { borderRadius: '50%' },
        itemWidth: 12,
        itemHeight: 12,
      },
      grid: {
        left: 10,
        right: 10,
        top: 50,
        bottom: 16,
        show: false,
        containLabel: true,
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
      },
      xAxis: {
        type: 'category',
        data: [
          t('monthSuffix', { month: a[0].MONTH }),
          t('monthSuffix', { month: a[1].MONTH }),
          t('currentMonth'),
        ],
        axisLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            width: 1,
            color: '#E7EAF3',
          },
        },
        axisLabel: {
          formatter: (value, index) => index === 2 ? `{bold|${value}}` : `{light|${value}}`,
          rich: {
            light: { fontWeight: 400, fontSize: 16, color: '#666666' },
            bold: { fontWeight: 700, fontSize: 16, color: '#2B73FB' },
          },
        },
        axisTick: { show: false },
        splitLine: { show: false },
      },
      series: [
        {
          name: t('pass'),
          type: 'bar',
          stack: 'total',
          barWidth: '32%',
          itemStyle: { color: '#71A2FF' },
          label: {
            show: true,
            position: 'inside',
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '700',
            formatter: (params) => params.value,
          },
          barGap: '30%',
          data: rawData[0],
        },
        // {
        //   name: 'Gap',
        //   type: 'bar',
        //   stack: 'total',
        //   barWidth: '60%',
        //   itemStyle: { color: 'transparent' },
        //   data: rawData[0].map(() => 2),
        //   tooltip: { show: false },
        // },
        {
          name: t('fail'),
          type: 'bar',
          stack: 'total',
          barWidth: '32%',
          itemStyle: {
            color: '#FE6B6B',
            borderRadius: [8, 8, 0, 0],
          },
          label: {
            show: true,
            position: 'inside',
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '700',
            formatter: (params) => (params.value === '-' || params.value === 0 ? '' : params.value),
          },
          data: rawData[1],
        },
      ],
    };

    myChart.setOption(option);

    const resizeChart = () => {
      const isSmallScreen = window.innerWidth <= 1441;
      myChart.setOption({
        legend: {
          right: isSmallScreen ? undefined : 0,
          left: isSmallScreen ? 0 : undefined,
          top: isSmallScreen ? 50 : 0,
        },
      });
      myChart.resize();
    };

    window.addEventListener('resize', resizeChart);

    return () => {
      window.removeEventListener('resize', resizeChart);
      myChart.dispose();
    };
  }, [a]);

  return <div ref={chartRef} style={{ width: '100%', height: '330px', overflow: 'visible' }} />;
};

export default PassingExaminationChart;
