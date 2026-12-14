import ReactApexChart from 'react-apexcharts';
import { useTranslation } from 'react-i18next';

export const AttendTrendChart = (data) => {

  const { t } = useTranslation();

  // 1월부터 12월까지 초기화된 출석 수 배열
  const monthlyCounts = Array(12).fill(0);

  data?.postV1StudentAttSelectMonth?.info?.forEach((item) => {
    const month = new Date(item.att_day).getMonth(); // 0 ~ 11
    monthlyCounts[month]++;
  });

  const series = [
    {
      name: t('attendanceCount'),
      data: monthlyCounts,
    },
  ];

  const options = {
    legend: {
      show: false,
    },
    chart: {
      height: '100%',
      width: '100%',
      type: 'line',
      offsetX: 0, // x축 오프셋 초기화
      offsetY: 0, // y축 오프셋 초기화
      toolbar: { show: false },
      events: {
        click: () => false, // 클릭 이벤트 무시
      },
    },
    colors: ['#2b73fb'],
    plotOptions: {
      line: {
        isSlopeChart: false,
        colors: {
          threshold: 0,
          colorAboveThreshold: undefined,
          colorBelowThreshold: undefined,
        },
      },
    },
    stroke: {
      curve: 'straight', // 부드러운 곡선 적용
      width: 3, // 선 두께 조정
    },
    markers: {
      size: 3, // 원형 마커 크기
      offsetX: 0, // 마커 x축 위치 보정
      offsetY: 0, // 마커 y축 위치 보정
      colors: '#fff',
      strokeColors: '#2b73fb',
      strokeWidth: 2,
      hover: {
        size: 4,
        sizeOffset: 1,
      },
    },
    grid: {
      padding: {
        left: 0, // 왼쪽 패딩 초기화
        right: 0, // 오른쪽 패딩 초기화
        top: 0, // 상단 패딩 조정
        bottom: 0,
      },
    },
    states: {
      active: {
        filter: {
          type: 'none', // 클릭 시 선 강조 비활성화
        },
      },
      hover: {
        filter: {
          type: 'none',
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: [
        t('jan'),
        t('feb'),
        t('mar'),
        t('apr'),
        t('may'),
        t('jun'),
        t('jul'),
        t('aug'),
        t('sep'),
        t('oct'),
        t('nov'),
        t('dec'),
      ],
      position: 'bottom',
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: true,
        rotate: 0, // 회전 각도 0도 (가로 정렬)
        offsetX: 0, // 필요시 x축 위치 조정
        offsetY: 0, // 필요시 y축 위치 조정
        style: {
          colors: ['#666666'],
          fontSize: '12px',
          fontWeight: '600',
        },
      },
      tooltip: {
        enabled: false,
      },
      tickPlacement: 'between',
    },
    yaxis: {
      min: 0,        // 최소값 0 고정
      max: 31,       // 최대값 31 고정
      tickAmount: 5, // 눈금 수 (적절히 조절)
      forceNiceScale: false,
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: true,
        offsetX: -10,
        offsetY: 0,
        style: {
          colors: '#666666',
          fontSize: '12px',
          fontWeight: '600',
        },
        formatter: (value) => Math.floor(value),
      },
    },
  };

  return (
    <div className="attend_trend_chart">
      <ReactApexChart options={options} series={series} type="line" height={'100%'} />
    </div>
  );
};
