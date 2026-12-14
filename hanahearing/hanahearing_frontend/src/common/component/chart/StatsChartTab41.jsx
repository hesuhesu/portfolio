import * as Chart from 'chart.js';
import { useEffect, useRef } from 'react';

Chart.Chart.register(
  Chart.LineController,
  Chart.BarController,
  Chart.LineElement,
  Chart.BarElement,
  Chart.PointElement,
  Chart.LinearScale,
  Chart.CategoryScale,
  Chart.Legend,
  Chart.Tooltip,
);

// 범례용 아이콘 이미지
const chartIcon1 = new Image();
chartIcon1.src = process.env.PUBLIC_URL + '/assets/icons/tab4_chart1.svg';
const chartIcon2 = new Image();
chartIcon2.src = process.env.PUBLIC_URL + '/assets/icons/tab4_chart2.svg';

export default function StatsChartTab41({ chartData }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const getAxisRange = (values) => {
    const min = Math.min(...values);
    const max = Math.max(...values);

    if (min === max) {
      return {
        min: min - 1,
        max: max + 1,
      };
    }

    const padding = (max - min) * 0.1;

    return {
      min: Math.floor(min - padding),
      max: Math.ceil(max + padding),
    };
  };

  useEffect(() => {
    if (!chartData) return;

    if (chartRef.current) chartRef.current.destroy();

    const barRange = getAxisRange([
      ...chartData.logisticsMargin,
      ...chartData.royalty,
      ...chartData.hqProfit,
    ]);

    const lineRange = getAxisRange(chartData.totalSales);

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: chartData.labels,
        datasets: [
          {
            label: '물류마진',
            data: chartData.logisticsMargin,
            backgroundColor: '#2C8BFF',
            borderRadius: 2,
            barPercentage: 1,
            categoryPercentage: 0.7,
            yAxisID: 'y',
            order: 3,
          },
          {
            label: '로열티',
            data: chartData.royalty,
            backgroundColor: '#22C5AD',
            borderRadius: 2,
            barPercentage: 1,
            categoryPercentage: 0.7,
            yAxisID: 'y',
            order: 4,
          },
          {
            type: 'line',
            label: '본사 영업이익',
            data: chartData.hqProfit,
            borderColor: '#FFAB1A',
            borderWidth: 2,
            pointRadius: 3,
            pointBackgroundColor: '#FFAB1A',
            tension: 0,
            fill: false,
            yAxisID: 'y',
            order: 1,
          },
          {
            type: 'line',
            label: '가맹점 전체 매출',
            data: chartData.totalSales,
            borderColor: '#7367F0',
            borderWidth: 2,
            borderDash: [5, 3],
            pointRadius: 3,
            pointBackgroundColor: '#7367F0',
            tension: 0,
            fill: false,
            yAxisID: 'y2',
            order: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              padding: 30,
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
              generateLabels(chart) {
                const labels =
                  Chart.Chart.defaults.plugins.legend.labels.generateLabels(
                    chart,
                  );

                labels.forEach((label) => {
                  if (label.text === '본사 영업이익') {
                    label.pointStyle = chartIcon1;
                  } else if (label.text === '가맹점 전체 매출') {
                    label.pointStyle = chartIcon2;
                  } else {
                    label.pointStyle = 'rectRounded';
                  }
                });

                // 원하는 순서로 정렬
                const order = [
                  '물류마진',
                  '로열티',
                  '본사 영업이익',
                  '가맹점 전체 매출',
                ];
                const ordered = [];
                order.forEach((text) => {
                  const found = labels.find((l) => l.text === text);
                  if (found) ordered.push(found);
                });
                labels.forEach((l) => {
                  if (!order.includes(l.text)) ordered.push(l);
                });

                return ordered;
              },
            },
          },
          tooltip: { mode: 'index', intersect: false },
        },
        scales: {
          x: {
            border: { color: '#ABABAB' },
            grid: { color: '#DDDDDD' },
            ticks: {
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
              maxRotation: 60,
              minRotation: 45,
            },
          },
          y: {
            position: 'left',
            min: barRange.min,
            max: barRange.max,
            grid: { color: '#DDDDDD' },
            border: { color: '#ABABAB' },
            title: {
              display: true,
              text: '본사 수익',
              font: { size: 14, family: "'Pretendard-Bold', sans-serif" },
              color: '#2C8BFF',
            },
            ticks: {
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222',
            },
          },
          y2: {
            position: 'right',
            min: lineRange.min,
            max: lineRange.max,
            border: { color: '#ABABAB' },
            // grid: { color: '#DDDDDD' },
            title: {
              display: true,
              text: '가맹점 매출',
              font: { size: 14, family: "'Pretendard-Bold', sans-serif" },
              color: '#7367F0',
            },
            grid: { display: false },
            ticks: {
              font: { size: 16, family: "'Pretendard-Regular', sans-serif" },
              color: '#222222',
            },
          },
        },
      },
      plugins: [
        {
          id: 'legendMargin',
          beforeInit(chart) {
            const original = chart.legend.fit;
            chart.legend.fit = function () {
              original.call(this);
              this.height += 30;
              this.top = 0;
            };
          },
        },
      ],
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [chartData]);

  return (
    <div style={{ height: 500, position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          right: 30,
          top: 50,
          textAlign: 'right',
          fontSize: 12,
          color: '#707070',
          marginBottom: 10,
        }}
      >
        단위: 만원
      </div>
      <canvas ref={canvasRef} />
    </div>
  );
}
