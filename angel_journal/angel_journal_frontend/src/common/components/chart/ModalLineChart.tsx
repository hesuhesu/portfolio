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

type MonthlyStat = {
  year: number;
  month: number;
  value: number;
};

type LineDataItem = {
  scName: string;
  monthlyData: MonthlyStat[];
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

const ModalLineChart = ({ data }: { data?: LineDataItem[] }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  // 📌 실제 데이터 없을 때 더미
  const dummyData: LineDataItem[] = [
    {
      scName: '외상',
      monthlyData: [
        { year: 2024, month: 7, value: 18 },
        { year: 2024, month: 8, value: 42 },
        { year: 2024, month: 9, value: 25 },
        { year: 2024, month: 10, value: 55 },
      ],
    },
    {
      scName: '호흡기계',
      monthlyData: [
        { year: 2024, month: 7, value: 35 },
        { year: 2024, month: 8, value: 15 },
        { year: 2024, month: 9, value: 45 },
        { year: 2024, month: 10, value: 20 },
      ],
    },
  ];

  const actualData = data || dummyData;

  /**
   * 1️⃣ 데이터 가공: 상위 5개 + 기타 묶기
   */
  const processedData = useMemo(() => {
    if (!actualData || actualData.length === 0) return [];

    // 각 증상별 총합 계산
    const symptomTotals = actualData.map((item) => ({
      ...item,
      totalCount: item.monthlyData.reduce((sum, month) => sum + month.value, 0),
    }));

    // 총합 기준으로 내림차순 정렬
    const sorted = [...symptomTotals].sort((a, b) => b.totalCount - a.totalCount);
    
    const top5 = sorted.slice(0, 5);
    const others = sorted.slice(5);

    if (others.length === 0) return top5;

    // 기타 항목들의 월별 데이터 병합
    const etcMonthlyData: { [key: string]: MonthlyStat } = {};
    
    others.forEach((item) => {
      item.monthlyData.forEach((month) => {
        const key = `${month.year}-${month.month}`;
        if (!etcMonthlyData[key]) {
          etcMonthlyData[key] = { year: month.year, month: month.month, value: 0 };
        }
        etcMonthlyData[key].value += month.value;
      });
    });

    const etcItem = {
      scName: '기타',
      monthlyData: Object.values(etcMonthlyData).sort((a, b) =>
        a.year === b.year ? a.month - b.month : a.year - b.year,
      ),
      totalCount: others.reduce((sum, item) => sum + item.totalCount, 0),
      _details: others, // 내부 상세 보관
    } as any;

    return [...top5, etcItem];
  }, [actualData]);

  /**
   * 2️⃣ labels 만들기 (전체 데이터에서 연월 수집 → 정렬 → 중복 제거)
   */
  const labels = useMemo(() => {
    const all = processedData.flatMap((item) => item.monthlyData);

    const sorted = all.sort((a, b) =>
      a.year === b.year ? a.month - b.month : a.year - b.year,
    );

    const unique = Array.from(
      new Map(sorted.map((m) => [`${m.year}-${m.month}`, m])).values(),
    );

    return unique.map((m) => `${m.year}.${m.month}`);
  }, [processedData]);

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
   * 3️⃣ 색상
   */
  const lineColors = useMemo(() => {
    return processedData.map((d, i) =>
      d.scName === '기타' ? '#B5B5B8' : presetColors[i % presetColors.length],
    );
  }, [processedData]);

  /**
   * 4️⃣ Chart.js 생성 및 업데이트
   */
  useEffect(() => {
    if (!chartRef.current) return;
    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    if (!chartInstance.current) {
      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: processedData.map((item, index) => ({
            label: item.scName,
            data: labels.map((labelText) => {
              const [year, month] = labelText.split('.').map(Number);
              const found = item.monthlyData.find(
                (m) => m.year === year && m.month === month,
              );
              return found?.value ?? 0;
            }),
            borderColor: lineColors[index],
            backgroundColor: lineColors[index] + '20',
            borderWidth: 3,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: lineColors[index],
            tension: 0,
            fill: false,
          })),
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: {
            padding: {
              top: 35,
              // left: 10,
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
              backgroundColor: '#E7ECF3',
              titleColor: '#212529',
              bodyColor: '#212529',
              titleFont: { family: 'Pretendard', size: 14, weight: 'bold' },
              bodyFont: { family: 'Pretendard', size: 12 },
              padding: 12,
              cornerRadius: 8,
              displayColors: true,
              borderColor: '#E7ECF3',
              borderWidth: 1,
              usePointStyle: true,
              callbacks: {
                label: (ctx) => {
                  const label = ctx.dataset.label || '';
                  const value = ctx.parsed.y;
                  
                  // 기타 항목인 경우 상세 정보 표시
                  if (label === '기타') {
                    const datasetIndex = ctx.datasetIndex;
                    const chartData: any = processedData[datasetIndex];
                    if (chartData._details) {
                      const monthLabel = ctx.label;
                      const [year, month] = monthLabel.split('.').map(Number);
                      
                      const detailsForMonth = chartData._details
                        .map((detail: any) => {
                          const found = detail.monthlyData.find(
                            (m: MonthlyStat) => m.year === year && m.month === month,
                          );
                          return found ? `${detail.scName}: ${found.value}명` : null;
                        })
                        .filter(Boolean);
                      
                      return [`${label}: ${value}명`, ...detailsForMonth];
                    }
                  }
                  
                  return `${label}: ${value}명`;
                },
                title: (ctx) => {
                  const label = ctx[0].dataset.label;
                  const monthLabel = ctx[0].label;
                  return label === '기타' ? `${monthLabel} - 기타 항목 상세` : monthLabel;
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
              },
              border: {
                display: false,
              },
            },
          },
        },
      });
    } else {
      chartInstance.current.data.labels = labels;
      chartInstance.current.data.datasets = processedData.map((item, index) => ({
        ...chartInstance.current!.data.datasets[index],
        label: item.scName,
        data: labels.map((labelText) => {
          const [year, month] = labelText.split('.').map(Number);
          const found = item.monthlyData.find(
            (m) => m.year === year && m.month === month,
          );
          return found?.value ?? 0;
        }),
        borderColor: lineColors[index],
        backgroundColor: lineColors[index] + '20',
      }));
      chartInstance.current.update();
    }

    return () => {
      chartInstance.current?.destroy();
      chartInstance.current = null;
    };
  }, [processedData, labels, lineColors]);

  return (
    <div style={{ position: 'relative', height: '320px', width: '1500px' }}>
      <span className='chart_y-title'>(인원)</span>
      <canvas ref={chartRef} />
    </div>
  );
};

export default ModalLineChart;
