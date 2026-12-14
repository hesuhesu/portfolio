import * as Chart from 'chart.js';
import { useEffect, useMemo, useRef } from 'react';

Chart.Chart.register(
  Chart.DoughnutController,
  Chart.ArcElement,
  Chart.Legend,
  Chart.Tooltip,
);

const LABELS = ['원가', '운영비', '인건비', '광고비', '임차료', '기타'];
const RATE_KEYS = [
  'costRate',
  'operatingRate',
  'laborRate',
  'adRate',
  'rentRate',
  'etcRate',
];
const COLORS = [
  '#5F72FF',
  '#1D2E5D',
  '#22C5AD',
  '#FFBA5F',
  '#EE5454',
  '#AFB8BF',
];

const toSafeNumber = (value) => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  const parsed = Number(
    String(value ?? '')
      .replaceAll(',', '')
      .trim(),
  );
  return Number.isFinite(parsed) ? parsed : 0;
};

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

export default function StatsChart5({ item, isLoading = false }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const values = useMemo(() => {
    if (!item) {
      return LABELS.map(() => 0);
    }
    return RATE_KEYS.map((key) => toSafeNumber(item[key]));
  }, [item]);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (!item) {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
      return;
    }
    if (chartRef.current) chartRef.current.destroy();

    const centerName = item.centerName ?? '-';

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: LABELS,
        datasets: [
          {
            data: values,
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
          centerText: { text: centerName },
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
  }, [item, values]);

  if (isLoading) {
    return (
      <div
        className="d-flex align-items-center justify-content-center color-60"
        style={{ minHeight: 360, minWidth: 220, width: '100%' }}
      >
        데이터를 불러오는 중입니다.
      </div>
    );
  }

  if (!item) {
    return (
      <div
        className="d-flex align-items-center justify-content-center color-60"
        style={{ minHeight: 360, minWidth: 220, width: '100%' }}
      >
        조회 결과가 없습니다.
      </div>
    );
  }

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
              <b style={{ color: '#0044FF', fontWeight: 700 }}>{values[i]}</b>%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
