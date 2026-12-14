import { ApexOptions } from 'apexcharts';
import { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';

const MONTHS = [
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
    if (yMax % div === 0) return div;
  }
  return 1;
};

type DualProps = {
  mode: 'dual';
  chartTitle: React.ReactNode;
  barLegend: string;
  lineLegend: string;
  barData: number[];
  lineData: number[];
  leftAxisSuffix?: string;
  rightAxisSuffix?: string;
};

type SingleProps = {
  mode: 'single';
  chartTitle: React.ReactNode;
  barLegend: string;
  lineLegend: string;
  barData: number[];
  lineData: number[];
};

type Props = DualProps | SingleProps;

/**
 * 체험 모드 전용 — API·dummy 대신 props로 받은 월별 시리즈만 표시
 */
const ExperienceMonthlyMixedChart = (props: Props) => {
  const { chartOptions, series } = useMemo(() => {
    const barData = props.barData.length === 12 ? props.barData : Array(12).fill(0);
    const lineData = props.lineData.length === 12 ? props.lineData : Array(12).fill(0);

    if (props.mode === 'single') {
      const maxValue = Math.max(...barData, ...lineData);
      const yAxisMax =
        maxValue === 0 ? 10 : Math.ceil((maxValue * 1.1) / 10) * 10;
      const opts: ApexOptions = {
        chart: {
          type: 'line',
          height: 230,
          toolbar: { show: false },
          zoom: { enabled: false },
          selection: { enabled: false },
        },
        stroke: { width: [0, 3] },
        plotOptions: {
          bar: {
            columnWidth: '30%',
            borderRadius: 4,
            borderRadiusApplication: 'end',
            borderRadiusWhenStacked: 'last',
          },
        },
        dataLabels: {
          enabled: true,
          enabledOnSeries: [0],
          formatter(val: number) {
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
          dropShadow: { enabled: false },
        },
        labels: MONTHS,
        xaxis: {
          categories: MONTHS,
          labels: {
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
          tickAmount: getTickAmount(yAxisMax),
          labels: {
            formatter(val: number) {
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
        fill: { opacity: [0.85, 1] },
        tooltip: {
          y: {
            formatter(val: number) {
              return Math.round(val).toLocaleString();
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
        markers: {
          size: 6,
          strokeWidth: 0,
          hover: { size: 8 },
        },
      };

      const ser = [
        { name: props.barLegend, type: 'column' as const, data: barData },
        { name: props.lineLegend, type: 'line' as const, data: lineData },
      ];
      return { chartOptions: opts, series: ser };
    }

    const barMax = Math.max(...barData);
    const lineMax = Math.max(...lineData);
    const y1Max = barMax === 0 ? 10 : Math.ceil((barMax * 1.1) / 10) * 10;
    const y2Max = lineMax === 0 ? 5 : Math.ceil((lineMax * 1.1) / 1) * 1;
    const leftSuf = props.leftAxisSuffix ?? ' 원';
    const rightSuf = props.rightAxisSuffix ?? ' 건';

    const opts: ApexOptions = {
      chart: {
        type: 'line',
        height: 230,
        toolbar: { show: false },
        zoom: { enabled: false },
        selection: { enabled: false },
      },
      stroke: { width: [0, 3] },
      plotOptions: {
        bar: {
          columnWidth: '45%',
          borderRadius: 4,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'last',
        },
      },
      dataLabels: { enabled: false },
      labels: MONTHS,
      xaxis: {
        categories: MONTHS,
        labels: {
          style: {
            fontSize: '13px',
            colors: ['#555555'],
            fontFamily: "'Pretendard', sans-serif",
          },
        },
        tooltip: { enabled: false },
      },
      yaxis: [
        {
          min: 0,
          max: y1Max,
          tickAmount: getTickAmount(y1Max),
          labels: {
            formatter(val: number) {
              return Math.round(val).toLocaleString() + leftSuf;
            },
            style: {
              fontSize: '14px',
              colors: ['#555555'],
              fontFamily: "'Pretendard', sans-serif",
            },
          },
        },
        {
          opposite: true,
          min: 0,
          max: y2Max,
          tickAmount: getTickAmount(y2Max),
          labels: {
            formatter(val: number) {
              return Math.round(val).toLocaleString() + rightSuf;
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
      fill: { opacity: [0.85, 1] },
      tooltip: {
        y: {
          formatter(val: number) {
            return Math.round(val).toLocaleString();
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
      markers: {
        size: 4,
        strokeWidth: 0,
        hover: { size: 4 },
      },
    };

    const ser = [
      { name: props.barLegend, type: 'column' as const, data: barData },
      { name: props.lineLegend, type: 'line' as const, data: lineData },
    ];
    return { chartOptions: opts, series: ser };
  }, [props]);

  const barLegendClass = props.mode === 'dual' ? 'legend_text bar2' : 'legend_text bar1';
  const lineLegendClass = props.mode === 'dual' ? 'legend_text line2' : 'legend_text line1';

  const legend =
    props.mode === 'dual' ? (
      <>
        <span className={barLegendClass}>{props.barLegend}</span>
        <span className={lineLegendClass}>{props.lineLegend}</span>
      </>
    ) : (
      <>
        <span className={lineLegendClass}>{props.lineLegend}</span>
        <span className={barLegendClass}>{props.barLegend}</span>
      </>
    );

  return (
    <div className='mixed-chart-container'>
      <div className='flex_row_between_center'>
        <div className='chart_title'>{props.chartTitle}</div>
        <div className='flex_row_center g-20px'>
          {legend}
          <span className='ft-13px' style={{ color: '#888' }}>
            체험 데이터 · 이번 달 기준
          </span>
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

export default ExperienceMonthlyMixedChart;
