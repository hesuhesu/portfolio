import {
  ArcElement,
  Chart,
  DoughnutController,
  Legend,
  Tooltip,
} from 'chart.js';
import { useEffect, useRef, useMemo } from 'react';
import { GetSymptomDetailRankForm } from '../../../interface/statistics';
import { GetCommcodeForm } from '../../../interface/commcode';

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

const ModalPieChart = ({
  data,
  symptomDetailRank,
  scCodeList,
}: {
  data?: PieDataItem[];
  symptomDetailRank?: GetSymptomDetailRankForm[];
  scCodeList?: GetCommcodeForm[];
}) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  // 임시 더미 데이터
  const dummyData: PieDataItem[] = [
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

    let top5 = sorted.slice(0, 5);
    const others = sorted.slice(5);

    // 하위 증상 랭크 추가
    top5 = top5?.map((e) => ({
      ...e,
      detailRank:
        symptomDetailRank?.find((r) => r?.symptomCategoryName === e?.scName)
          ?.list || [],
    }));

    if (others.length === 0) return top5;

    const etcTotal = others.reduce((sum, item) => sum + item.totalCount, 0);

    // 기타를 한 덩어리로 표현하지만 내부 세부 데이터 포함
    let newVar = [
      ...top5,
      {
        scName: '기타',
        totalCount: etcTotal,
        _details: others, // 내부 상세 보관
        detailRank:
          symptomDetailRank?.find((r) => r?.symptomCategoryCode === '그 외')
            ?.list || [],
      } as any,
    ];
    return newVar;
  }, [actualData]);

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
          // 🔥 더 명확한 숨김 상태 체크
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

          ctx.font = '700 16px Pretendard';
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
                font: { family: 'Pretendard', size: 16, weight: 400 },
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
              backgroundColor: 'rgba(231, 236, 243, 1)',
              titleColor: '#212529',
              bodyColor: '#212529',
              titleFont: { family: 'Pretendard', size: 14, weight: 'bold' },
              bodyFont: { family: 'Pretendard', size: 12 },
              padding: 17,
              cornerRadius: 8,
              displayColors: false,
              borderColor: '#B5B5B8',
              borderWidth: 1,
              boxPadding: 4,
              caretPadding: 6,
              usePointStyle: false,
              callbacks: {
                label: (ctx: any) => {
                  // 🔥 숨겨진 데이터는 툴팁에 표시하지 않음
                  if (!ctx.chart.getDataVisibility(ctx.dataIndex)) {
                    return null;
                  }

                  const label = ctx.label;
                  const dataIndex = ctx.dataIndex;
                  const chartData: any = processedData[dataIndex];

                  if (chartData?.detailRank?.length) {
                    let str = chartData?.detailRank?.map(
                      (item: any) => ` ${item.symptom}`,
                    );
                    return str + ', 그 외';
                  }

                  return '';

                  // 기타 항목이면 내부 세부 항목들을 표시
                  // if (chartData.scName === '기타' && chartData._details) {
                  //   return chartData._details.map(
                  //     (item: any) => `${item.scName}: ${item.totalCount}`,
                  //   );
                  // }
                  //
                  // return `${label}: ${ctx.parsed}`;
                },
                title: (ctx: any) => {
                  // 🔥 숨겨진 데이터는 툴팁 제목도 표시하지 않음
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
                    '0px 0px 4px 0px rgba(0,0,0,0.25)';
                  tooltipEl.style.opacity = '1';
                  tooltipEl.style.zIndex = '9999';
                  tooltipEl.style.fontWeight = '700';
                  document.body.appendChild(tooltipEl);
                }

                const tooltipModel = context.tooltip;

                // 🔥 숨겨진 데이터에 대한 툴팁은 표시하지 않음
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
        plugins: [dataLabelsPlugin],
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
    return <div>데이터가 없습니다.</div>;

  return (
    <div style={{ position: 'relative', height: '300px', width: '500px' }}>
      <canvas ref={chartRef} />
    </div>
  );
};

export default ModalPieChart;
