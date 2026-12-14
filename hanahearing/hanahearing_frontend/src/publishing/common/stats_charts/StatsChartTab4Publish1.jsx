import { useEffect, useRef } from 'react';
import * as Chart from 'chart.js';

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

const REGIONS = [
  '부산동래',
  '수원영통',
  '용인수지',
  '인천계산',
  '대구수성',
  '울산남동구',
  '화도마석',
  '대전동구',
  '안산본부',
  '안산반월',
  '하남',
  '광주광산',
  '남양주수정',
  '상수수정',
  '구리',
  '노원',
  '노원북구',
  '포항북구',
  '영등포',
  '부산수영',
  '풍주',
  '미사하남',
  '전주본산',
  '강북상원',
  '구로디지컬',
  '은평구꽃',
  '대구달서',
];

const LOGISTICS_MARGIN = [
  2.05, 1.95, 1.9, 1.8, 1.75, 2.1, 1.7, 1.85, 1.75, 1.65, 1.5, 1.55, 1.5, 1.45,
  1.35, 1.3, 1.05, 1.0, 1.1, 1.0, 1.05, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7,
];
const ROYALTY = [
  0.5, 0.5, 0.5, 0.45, 0.4, 0.5, 0.4, 0.35, 0.3, 0.25, 0.3, 0.35, 0.3, 0.25,
  0.25, 0.2, 0.2, 0.15, 0.2, 0.15, 0.15, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
];
const HQ_PROFIT = [
  2.5, 2.4, 2.5, 2.4, 2.3, 2.5, 2.35, 2.2, 1.9, 1.6, 1.7, 1.8, 1.7, 1.6, 1.55,
  1.5, 1.5, 1.45, 1.5, 1.35, 1.3, 1.2, 1.1, 1.1, 1.0, 0.95, 0.9,
];
const TOTAL_SALES = [
  27, 26, 28, 25, 24, 28, 23, 22, 18, 14, 16, 17, 16, 15, 15, 14, 14.5, 13, 15,
  12, 12.5, 11, 10, 9.5, 9, 8.5, 8,
];

// 범례용 아이콘 이미지
const chartIcon1 = new Image();
chartIcon1.src = process.env.PUBLIC_URL + '/assets/icons/tab4_chart1.svg';
const chartIcon2 = new Image();
chartIcon2.src = process.env.PUBLIC_URL + '/assets/icons/tab4_chart2.svg';

export default function StatsChartTab4Publish1() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart.Chart(canvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: REGIONS,
        datasets: [
          {
            label: '물류마진',
            data: LOGISTICS_MARGIN,
            backgroundColor: '#2C8BFF',
            borderRadius: 2,
            barPercentage: 1,
            categoryPercentage: 0.7,
            yAxisID: 'y',
            order: 3,
          },
          {
            label: '로열티',
            data: ROYALTY,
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
            data: HQ_PROFIT,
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
            data: TOTAL_SALES,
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
            min: 0,
            max: 3,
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
            min: 0,
            max: 30,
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
  }, []);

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
