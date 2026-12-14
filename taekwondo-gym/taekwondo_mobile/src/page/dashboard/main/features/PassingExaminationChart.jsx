import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const PassingExaminationChart = ({ a }) => {
  if (!Array.isArray(a)) {
    return (
      <div
        style={{
          display: 'flex',
          padding: '90px',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontWeight: 'bold' }}>데이터를 불러오는 중입니다.</span>
        <span style={{ fontWeight: 'bold' }}>잠시만 기다려주세요.</span>
      </div>
    );
  }

  const chartRef = useRef(null);

  useEffect(() => {
    const rawData = [
      [
        Number(a?.[0]?.PASS_OK_COUNT),
        Number(a?.[1]?.PASS_OK_COUNT),
        Number(a?.[2]?.PASS_OK_COUNT),
      ], // 합격자
      [
        Number(a?.[0]?.PASS_NO_COUNT),
        Number(a?.[1]?.PASS_NO_COUNT),
        Number(a?.[2]?.PASS_NO_COUNT),
      ], // 불합격자
    ];

    const grid = {
      left: 10,
      right: 10,
      top: 50,
      bottom: 16,
      show: false,
      containLabel: true,
    };

    const labelStyle = {
      show: true,
      position: 'inside',
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '700',
      formatter: (params) => params.value,
    };

    const series = [
      {
        name: '합격',
        type: 'bar',
        stack: 'total',
        barWidth: '32%',
        itemStyle: {
          color: '#71A2FF',
        },
        label: labelStyle,
        barGap: '30%',
        data: rawData[0],
      },
      {
        name: 'Gap',
        type: 'bar',
        stack: 'total',
        barWidth: '60%',
        itemStyle: {
          color: 'transparent',
        },
        data: rawData[0].map(() => 2),
        tooltip: {
          show: false,
        },
      },
      {
        name: '불합격',
        type: 'bar',
        stack: 'total',
        barWidth: '32%',
        itemStyle: {
          color: '#FE6B6B',
          borderRadius: [8, 8, 0, 0],
        },
        label: labelStyle,
        data: rawData[1],
      },
    ];

    const option = {
      title: {
        text: '최근 3개월 승급 심사 합격 현황',
        left: 'left',
        top: 0,
        textStyle: {
          fontSize: 20,
          fontWeight: '700',
          color: '#010101',
          fontFamily: 'Pretendard, sans-serif',
        },
        padding: [0, 0, 15, 0],
        subtextStyle: {
          height: 1,
          backgroundColor: '#e0e0e0',
          padding: [10, 0, 0, 0],
        },
      },
      legend: {
        data: ['합격', '불합격'],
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
        itemStyle: {
          borderRadius: '50%',
        },
        itemWidth: 12,
        itemHeight: 12,
      },
      grid,
      yAxis: {
        type: 'value',
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
      },
      xAxis: {
        type: 'category',
        data: [`${a[0].MONTH}월`, `${a[1].MONTH}월`, '당월'],
        axisLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            width: 1,
            color: '#E7EAF3',
          },
        },
        axisLabel: {
          formatter: function (value, index) {
            return index === 2 ? `{bold|${value}}` : `{light|${value}}`;
          },
          rich: {
            light: {
              fontWeight: 400,
              fontSize: 16,
              color: '#666666',
            },
            bold: {
              fontWeight: 700,
              fontSize: 16,
              color: '#2B73FB',
            },
          },
        },
        grid: {
          left: '10%',
          right: '10%',
          bottom: '10%',
          top: '10%',
          containLabel: true,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
      },
      series,
    };

    const myChart = echarts.init(chartRef.current);
    myChart.setOption(option);

    const resizeChart = () => myChart.resize();
    window.addEventListener('resize', resizeChart);

    return () => {
      window.removeEventListener('resize', resizeChart);
      myChart.dispose();
    };
  }, []);

  return (
    <div
      ref={chartRef}
      style={{ width: '100%', height: '330px', overflow: 'visible' }}
    />
  );
};

export default PassingExaminationChart;
