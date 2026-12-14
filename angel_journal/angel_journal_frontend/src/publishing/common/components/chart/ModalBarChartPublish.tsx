import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { useEffect, useRef, useMemo } from 'react';

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
);

type BarDataItem = {
  scName: string;
  totalCount: number;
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

const ModalBarChartPublish = ({ data }: { data?: BarDataItem[] }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  // 임시 더미 데이터
  const dummyData: BarDataItem[] = [
    { scName: '외상', totalCount: 35 },
    { scName: '호흡기계', totalCount: 28 },
    { scName: '소화기계', totalCount: 22 },
    { scName: '두통', totalCount: 15 },
    { scName: '순환기계', totalCount: 12 },
    { scName: '기타', totalCount: 8 },
  ];

  // 실제 데이터가 없으면 더미 데이터 사용
  const actualData = data || dummyData;

  /**
   * 1️⃣ 데이터 가공: 상위 5개 + 기타 묶기
   */
  const processedData = useMemo(() => {
    if (!actualData || actualData.length === 0) return [];
    const sorted = [...actualData].sort((a, b) => b.totalCount - a.totalCount);
    const top5 = sorted.slice(0, 5);
    const others = sorted.slice(5);

    if (others.length === 0) return top5;

    const etcTotal = others.reduce((sum, item) => sum + item.totalCount, 0);
    return [
      ...top5,
      {
        scName: '기타',
        totalCount: etcTotal,
        _details: others,
      } as any,
    ];
  }, [actualData]);

  /**
   * 2️⃣ 색상 배열 생성
   */
  const backgroundColors = useMemo(() => {
    if (!processedData) return [];
    return processedData.map((d, i) =>
      d.scName === '기타'
        ? '#B5B5B8'
        : presetColors[i % (presetColors.length - 1)],
    );
  }, [processedData]);

  /**
   * 3️⃣ Chart.js 초기화 및 업데이트
   */
  useEffect(() => {
    if (!chartRef.current || !processedData) return;
    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    if (!chartInstance.current) {
      chartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: processedData.map((d) => d.scName),
          datasets: [
            {
              data: processedData.map((d) => d.totalCount),
              backgroundColor: backgroundColors,
              borderWidth: 0,
              borderRadius: {
                topLeft: 8,
                topRight: 8,
                bottomLeft: 0,
                bottomRight: 0,
              },
              borderSkipped: false,
              barPercentage: 0.6,
              categoryPercentage: 0.8,
            },
          ],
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
              // align: 'start',
              labels: {
                font: { family: 'Pretendard', size: 16, weight: 400 },
                usePointStyle: false,
                boxWidth: 16,
                boxHeight: 16,
                borderRadius: 4,
                padding: 14,
                generateLabels: function (chart: any) {
                  const data = chart.data;
                  if (data.labels.length && data.datasets.length) {
                    return data.labels.map((label: string, i: number) => ({
                      // 기타일 경우 그냥 '기타'로만 표기
                      text: label === '기타' ? '기타' : label,
                      fillStyle: data.datasets[0].backgroundColor[i],
                      strokeStyle: data.datasets[0].backgroundColor[i],
                      lineWidth: 0,
                      pointStyle: 'rect',
                      borderRadius: 4,
                      hidden: false,
                      index: i,
                    }));
                  }
                  return [];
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
                  return `${label}${label ? ': ' : ''}${value}`;
                },
              },
            },
          },
          scales: {
            x: {
              grid: {
                display: false,
              },
              ticks: {
                font: { family: 'Pretendard', size: 16, weight: 400 },
                color: '#222',
              },
            },
            y: {
              beginAtZero: true,
              grid: {
                color: '#ABABAB',
                // drawBorder: false,
              },
              ticks: {
                font: { family: 'Pretendard', size: 16, weight: 400 },
                color: '#222',
                stepSize: 10,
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
              const xAxis = chart.scales.x;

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
      chartInstance.current.data.labels = processedData.map((d) => d.scName);
      chartInstance.current.data.datasets[0].data = processedData.map(
        (d) => d.totalCount,
      );
      chartInstance.current.data.datasets[0].backgroundColor = backgroundColors;
      chartInstance.current.update();
    }

    return () => {
      chartInstance.current?.destroy();
      chartInstance.current = null;
    };
  }, [processedData, backgroundColors]);

  if (!processedData || processedData.length === 0)
    return <div>데이터가 없습니다.</div>;

  return (
    <div style={{ position: 'relative', height: '300px', width: '900px' }}>
      <canvas ref={chartRef} />
    </div>
  );
};

export default ModalBarChartPublish;
