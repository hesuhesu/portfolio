import {
  CategoryScale,
  Chart,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { useEffect, useRef, useMemo } from 'react';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
);

type LineDataItem = {
  scName: string;
  monthlyData: number[]; // 1월부터 12월까지의 데이터
};

const presetColors = [
  '#002563',
  '#005190',
  '#0A7DBB',
  '#FF5050',
  '#FF8F86',
  '#5856D6',
  '#AF52DE',
  '#B5B5B8',
];

const ModalLineChartPublish = ({ data }: { data?: LineDataItem[] }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  // 임시 더미 데이터 - 6개 카테고리별 월별 데이터
  const dummyData: LineDataItem[] = [
    {
      scName: '외상',
      monthlyData: [18, 42, 25, 55, 30, 48, 60, 35, 45, 28, 52, 22],
    },
    {
      scName: '호흡기계',
      monthlyData: [35, 15, 45, 20, 50, 25, 38, 55, 18, 42, 28, 48],
    },
    {
      scName: '소화기계',
      monthlyData: [12, 38, 18, 45, 22, 35, 28, 42, 15, 32, 25, 40],
    },
    {
      scName: '두통',
      monthlyData: [25, 8, 32, 12, 28, 18, 35, 15, 22, 30, 10, 38],
    },
    {
      scName: '순환기계',
      monthlyData: [15, 35, 8, 42, 18, 28, 22, 32, 12, 25, 20, 30],
    },
    {
      scName: '기타',
      monthlyData: [8, 25, 5, 32, 12, 18, 15, 22, 8, 28, 10, 20],
    },
  ];

  // 실제 데이터가 없으면 더미 데이터 사용
  const actualData = data || dummyData;

  /**
   * 1️⃣ 월별 라벨 생성 (1월 ~ 12월)
   */
  const monthLabels = useMemo(
    () => [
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
    ],
    [],
  );

  /**
   * 2️⃣ 색상 배열 생성
   */
  const lineColors = useMemo(() => {
    return actualData.map((d, i) =>
      d.scName === '기타' ? '#B5B5B8' : presetColors[i % presetColors.length],
    );
  }, [actualData]);

  // 커스텀 아이콘 이미지 생성
  const chartIcons = useMemo(() => {
    const icons = [];
    for (let i = 1; i <= 6; i++) {
      const img = new Image();
      img.src =
        import.meta.env.VITE_URL_PATH + `/assets/icons/line_chart_icon${i}.svg`;
      icons.push(img);
    }
    return icons;
  }, []);

  /**
   * 3️⃣ Chart.js 초기화 및 업데이트
   */
  useEffect(() => {
    if (!chartRef.current || !actualData) return;
    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    if (!chartInstance.current) {
      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: monthLabels,
          datasets: actualData.map((item, index) => ({
            label: item.scName,
            data: item.monthlyData,
            borderColor: lineColors[index],
            backgroundColor: lineColors[index] + '20', // 투명한 배경색
            borderWidth: 3,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: lineColors[index],
            // pointBorderColor: '#fff',
            // pointBorderWidth: 2,
            tension: 0, // 곡선 정도
            fill: false,
          })),
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: {
            padding: {
              top: 35,
              left: 10,
            },
          },
          plugins: {
            legend: {
              position: 'right',
              labels: {
                font: { family: 'Pretendard', size: 16, weight: 400 },
                color: '#222',
                usePointStyle: true,
                boxWidth: 16,
                boxHeight: 16,
                padding: 14,
                generateLabels: function (chart: any) {
                  const datasets = chart.data.datasets;
                  return datasets.map((dataset: any, i: number) => {
                    const icon = chartIcons[i % chartIcons.length];
                    return {
                      text: '  ' + dataset.label, // 텍스트 앞에 공백 추가
                      fillStyle: dataset.borderColor,
                      strokeStyle: dataset.borderColor,
                      lineWidth: 0,
                      pointStyle: icon,
                      hidden: !chart.isDatasetVisible(i),
                      index: i,
                    };
                  });
                },
              },
            },
            tooltip: {
              backgroundColor: 'rgba(231, 236, 243, 1)',
              titleColor: '#212529',
              bodyColor: '#212529',
              titleFont: { family: 'Pretendard', size: 14, weight: 'bold' },
              bodyFont: { family: 'Pretendard', size: 12 },
              padding: 12,
              cornerRadius: 8,
              displayColors: true,
              borderColor: 'rgba(231, 236, 243, 1)',
              borderWidth: 1,
              usePointStyle: true,
              callbacks: {
                label: (context: any) => {
                  const label = context.dataset.label || '';
                  const value = context.parsed.y;
                  return `${label}: ${value}명`;
                },
              },
            },
          },
          scales: {
            x: {
              grid: {
                color: '#ABABAB',
                display: false,
              },
              ticks: {
                font: { family: 'Pretendard', size: 16, weight: 400 },
                color: '#222',
              },
              border: {
                display: true,
              },
              offset: true,
            },
            y: {
              beginAtZero: true,
              grid: {
                color: '#ABABAB',
              },
              ticks: {
                font: { family: 'Pretendard', size: 16, weight: 400 },
                color: '#222',
                stepSize: 30,
                // callback: function (value) {
                //   return value + '명';
                // },
              },
              border: {
                display: false,
              },
            },
          },
        },
        plugins: [
          {
            id: 'yAxisTitle',
            afterDraw: (chart: any) => {
              const ctx = chart.ctx;
              const yAxis = chart.scales.y;

              ctx.save();
              ctx.textAlign = 'right';
              ctx.textBaseline = 'middle';
              ctx.font = '400 16px Pretendard';
              ctx.fillStyle = '#222';

              // y축 상단 오른쪽에 텍스트 그리기
              ctx.fillText('(인원)', yAxis.right - 2, yAxis.top - 25);
              ctx.restore();
            },
          },
        ],
      });
    } else {
      chartInstance.current.data.labels = monthLabels;
      chartInstance.current.data.datasets = actualData.map((item, index) => ({
        ...chartInstance.current!.data.datasets[index],
        label: item.scName,
        data: item.monthlyData,
        borderColor: lineColors[index],
        backgroundColor: lineColors[index] + '20',
      }));
      chartInstance.current.update();
    }

    return () => {
      chartInstance.current?.destroy();
      chartInstance.current = null;
    };
  }, [actualData, lineColors, monthLabels]);

  if (!actualData || actualData.length === 0)
    return <div>데이터가 없습니다.</div>;

  return (
    <div style={{ position: 'relative', height: '320px', width: '1500px' }}>
      <canvas ref={chartRef} />
    </div>
  );
};

export default ModalLineChartPublish;
