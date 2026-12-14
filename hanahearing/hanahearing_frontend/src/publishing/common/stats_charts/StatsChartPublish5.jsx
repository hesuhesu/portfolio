import { useEffect, useRef } from 'react';
import * as Chart from 'chart.js';

Chart.Chart.register(
  Chart.DoughnutController,
  Chart.ArcElement,
  Chart.Legend,
  Chart.Tooltip,
);

const STORE_NAME = '강남점';
const LABELS = ['원가', '운영비', '인건비', '광고비', '임차료', '기타'];
const VALUES = [36, 22, 16, 13, 8, 7];
const COLORS = [
  '#5F72FF',
  '#1D2E5D',
  '#22C5AD',
  '#FFBA5F',
  '#EE5454',
  '#AFB8BF',
];

const centerTextPlugin = {
  id: 'centerText',
  beforeDraw(chart) {
    const { ctx, width, height } = chart;
    const text = chart.config.options.plugins.centerText?.text;
    if (!text) return;
    ctx.save();
    ctx.font = "bold 20px 'Pretendard-Bold', sans-serif";
    ctx.fillStyle = '#222222';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);
    ctx.restore();
  },
};

export default function StatsChartPublish5() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: LABELS,
        datasets: [
          {
            data: VALUES,
            backgroundColor: COLORS,
            borderWidth: 0,
            hoverBorderColor: 'transparent',
            hoverOffset: 6,
          },
        ],
      },
      plugins: [centerTextPlugin],
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          centerText: { text: STORE_NAME },
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(0,0,0,0.85)',
            padding: 10,
            titleFont: { size: 13, family: "'Pretendard-Regular', sans-serif" },
            bodyFont: { size: 12, family: "'Pretendard-Regular', sans-serif" },
            callbacks: {
              label(context) {
                return ` ${context.label}: ${context.parsed}%`;
              },
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, []);

  return (
    <div
      style={{
        minWidth: 220,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 30,
      }}
    >
      <div style={{ width: 153, height: 153, margin: '0 auto' }}>
        <canvas ref={canvasRef} />
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, auto)',
          gap: '6px 20px',
          fontSize: 13,
          fontFamily: "'Pretendard-Regular', sans-serif",
        }}
      >
        {LABELS.map((label, i) => (
          <div
            key={i}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: '3px',
                backgroundColor: COLORS[i],
                flexShrink: 0,
              }}
            />
            <span style={{ color: '#4C4C5C' }}>{label}</span>
            <span style={{ color: '#4C4C5C' }}>
              <b style={{ color: '#0044FF', fontWeight: 700 }}>{VALUES[i]}</b>%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
