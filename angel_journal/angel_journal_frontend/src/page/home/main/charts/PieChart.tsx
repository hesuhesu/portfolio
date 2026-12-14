import {
  ArcElement,
  Chart,
  DoughnutController,
  Legend,
  Tooltip,
} from 'chart.js';
import { useEffect, useRef, useMemo } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

type PieDataItem = {
  scName: string;
  totalCount: number;
};

const presetColors = [
  '#002563',
  '#005190',
  '#0A7DBB',
  '#FF5050',
  '#FF8F86',
  '#5856D6', // 남색
  '#AF52DE', // 보라
  '#B5B5B8', // 회색
];

const PieChart = ({ data }: { data?: PieDataItem[] }) => {
  const { goToNavigation } = useGoToNavigation();
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  /**
   * 1️⃣ 데이터 가공: 상위 5개 + 기타 묶기
   */
  const processedData = useMemo(() => {
    if (!data || data.length === 0) return [];

    const sorted = [...data].sort((a, b) => b.totalCount - a.totalCount);

    const top5 = sorted.slice(0, 5);
    const others = sorted.slice(5);

    if (others.length === 0) return top5;

    const etcTotal = others.reduce((sum, item) => sum + item.totalCount, 0);

    // 기타를 한 덩어리로 표현하지만 내부 세부 데이터 포함
    return [
      ...top5,
      {
        scName: '기타',
        totalCount: etcTotal,
        _details: others, // 내부 상세 보관
      } as any,
    ];
  }, [data]);

  /**
   * 2️⃣ 색상 배열 생성
   * 기타는 회색 계열 고정
   */
  const backgroundColors = useMemo(() => {
    if (!processedData) return [];
    return processedData.map(
      (d, i) =>
        d.scName === '기타'
          ? '#B5B5B8' // 기타는 회색 고정
          : presetColors[i % (presetColors.length - 1)], // 기타 제외한 색 순서대로
    );
  }, [processedData]);

  /**
   * 3️⃣ 데이터 라벨 플러그인
   */
  const dataLabelsPlugin = useMemo(
    () => ({
      id: 'dataLabels',
      afterDraw: (chart: any) => {
        const { ctx } = chart;
        ctx.save();

        const meta = chart.getDatasetMeta(0);
        const total = chart.data.datasets[0].data.reduce(
          (a: number, b: number) => a + b,
          0,
        );

        meta.data.forEach((arc: any, index: number) => {
          if (arc.hidden || !chart.getDataVisibility(index)) {
            return;
          }

          const value = chart.data.datasets[0].data[index];
          const ratio = value / total;

          if (ratio < 0.03) return;

          const angle = arc.startAngle + (arc.endAngle - arc.startAngle) / 2;
          const radius = arc.outerRadius * 0.6;
          const x = arc.x + Math.cos(angle) * radius;
          const y = arc.y + Math.sin(angle) * radius;

          ctx.font = '700 14px Pretendard';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          const lineHeight = 14 * 1.4;
          ctx.fillText(chart.data.labels[index], x, y - lineHeight / 2);
          ctx.fillText(`${value}`, x, y + lineHeight / 2);
        });

        ctx.restore();
      },
    }),
    [],
  );

  /**
   * 4️⃣ Chart.js 초기화 및 업데이트
   */
  useEffect(() => {
    if (!chartRef.current || !processedData) return;
    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    if (!chartInstance.current) {
      chartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: processedData.map((d) => d.scName),
          datasets: [
            {
              data: processedData.map((d) => d.totalCount),
              backgroundColor: backgroundColors,
              borderWidth: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '0%',
          plugins: {
            legend: {
              position: 'right',
              labels: {
                font: { family: 'Pretendard', size: 14, weight: 400 },
                usePointStyle: false,
                boxWidth: 16,
                boxHeight: 16,
                borderRadius: 4,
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
              enabled: false,
              backgroundColor: 'rgba(231, 236, 243, 1)', // ← 완전히 불투명
              titleColor: '#212529',
              bodyColor: '#212529',
              titleFont: { family: 'Pretendard', size: 14, weight: 'bold' },
              bodyFont: { family: 'Pretendard', size: 12 },
              padding: 17,
              cornerRadius: 8,
              displayColors: false,
              borderColor: '#B5B5B8',
              borderWidth: 1,
              // 👇 아래 세 줄 추가
              boxPadding: 4,
              caretPadding: 6,
              usePointStyle: false,
              callbacks: {
                label: (ctx: any) => {
                  if (!ctx.chart.getDataVisibility(ctx.dataIndex)) {
                    return null;
                  }
                  const label = ctx.label;
                  const datasetIndex = ctx.datasetIndex;
                  const dataIndex = ctx.dataIndex;

                  const chartData: any = processedData[dataIndex];

                  // 기타 항목이면 내부 세부 항목들을 표시
                  if (chartData.scName === '기타' && chartData._details) {
                    return chartData._details.map(
                      (item: any) => `• ${item.scName}: ${item.totalCount}`,
                    );
                  }

                  return `${label}: ${ctx.parsed}`;
                },
                title: (ctx: any) => {
                  if (!ctx[0].chart.getDataVisibility(ctx[0].dataIndex)) {
                    return null;
                  }
                  const label = ctx[0].label;
                  return label === '기타' ? '기타 항목 상세' : label;
                },
              },
              position: 'nearest',
              intersect: false,
              external: function (context: any) {
                // Tooltip Element 생성
                let tooltipEl = document.getElementById('chartjs-tooltip');

                if (!tooltipEl) {
                  tooltipEl = document.createElement('div');
                  tooltipEl.id = 'chartjs-tooltip';
                  tooltipEl.style.position = 'absolute';
                  tooltipEl.style.background = '#E7ECF3';
                  tooltipEl.style.color = '#444';
                  tooltipEl.style.border = '1px solid #E7ECF3';
                  tooltipEl.style.borderRadius = '8px';
                  tooltipEl.style.padding = '8px 10px';
                  tooltipEl.style.pointerEvents = 'none';
                  tooltipEl.style.boxShadow =
                    ' 0px 0px 4px 0px rgba(0,0,0,0.25)';
                  tooltipEl.style.opacity = '1';
                  tooltipEl.style.zIndex = '9999';
                  tooltipEl.style.fontWeight = '700';
                  document.body.appendChild(tooltipEl);
                }

                const tooltipModel = context.tooltip;
                if (
                  tooltipModel.opacity === 0 ||
                  (tooltipModel.dataPoints &&
                    tooltipModel.dataPoints.length > 0 &&
                    !context.chart.getDataVisibility(
                      tooltipModel.dataPoints[0].dataIndex,
                    ))
                ) {
                  tooltipEl.style.opacity = '0';
                  return;
                }

                const position = context.chart.canvas.getBoundingClientRect();
                tooltipEl.innerHTML = tooltipModel.body
                  ? tooltipModel.body.map((b: any) => b.lines).join('<br>')
                  : '';

                tooltipEl.style.opacity = '1';
                tooltipEl.style.left =
                  position.left + window.scrollX + tooltipModel.caretX + 'px';
                tooltipEl.style.top =
                  position.top + window.scrollY + tooltipModel.caretY + 'px';
              },
            },
          },
          elements: { arc: { borderWidth: 0 } },
        },
        // plugins: [dataLabelsPlugin],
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
  }, [processedData, backgroundColors, dataLabelsPlugin]);

  useEffect(() => {
    return () => {
      const tooltipEl = document.getElementById('chartjs-tooltip');
      if (tooltipEl) tooltipEl.remove();
    };
  }, []);

  if (!processedData || processedData.length === 0)
    return <div className='flex_center'>조회된 데이터가 없습니다.</div>;

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <span
        style={{
          display: 'block',
          textAlign: 'right',
          marginTop: '5px',
          fontFamily: 'Pretendard',
          fontSize: '16px',
          fontWeight: 700,
          color: '#212529',
        }}
      >
        총&nbsp;
        <span className='point' style={{ color: '#18AFBA' }}>
          {processedData.reduce((sum, item) => sum + item.totalCount, 0)}
        </span>
        명
        <button
          className='tab_total_btn'
          onClick={() => goToNavigation('search-total/tab-1', {}, false)}
        >
          전체보기
        </button>
      </span>
      <div style={{ position: 'relative', height: '100px' }}>
        <canvas ref={chartRef} />
      </div>
    </div>
  );
};

export default PieChart;
