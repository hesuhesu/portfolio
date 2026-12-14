import React, { useRef, useEffect } from 'react';
import {
  Chart,
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

const PieChartPublish = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      if (ctx) {
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }
        chartInstance.current = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: [
              '외상',
              '호흡기계',
              '소화기계',
              '두통',
              '순환기계',
              '그 외',
            ],
            datasets: [
              {
                data: [8, 22, 12, 18, 32, 8],
                backgroundColor: [
                  '#00215D',
                  '#00468B',
                  '#0071BC',
                  '#FF5050',
                  '#FF8F86',
                  '#B5B5B8',
                ],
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
                  font: {
                    family: 'Pretendard',
                    size: 14,
                    weight: 400,
                  },
                  // padding: 20,
                  usePointStyle: false, // 포인트 스타일 사용 안함
                  boxWidth: 16, // 사각형 너비
                  boxHeight: 16, // 사각형 높이
                  borderRadius: 4, // 둥근 모서리
                  generateLabels: function (chart: any) {
                    const data = chart.data;
                    if (data.labels.length && data.datasets.length) {
                      return data.labels.map((label: string, i: number) => {
                        const backgroundColor =
                          data.datasets[0].backgroundColor[i];
                        return {
                          text: label,
                          fillStyle: backgroundColor,
                          strokeStyle: backgroundColor,
                          lineWidth: 0,
                          pointStyle: 'rect',
                          borderRadius: 4,
                          hidden: false,
                          index: i,
                        };
                      });
                    }
                    return [];
                  },
                },
              },
              tooltip: {
                enabled: true,
                backgroundColor: '#E7ECF3',
                titleColor: '#212529',
                bodyColor: '#6c757d',
                titleFont: {
                  family: 'Pretendard',
                  size: 14,
                  weight: 'bold',
                },
                bodyFont: {
                  family: 'Pretendard',
                  size: 12,
                },
                padding: 17,
                cornerRadius: 8,
                displayColors: false,
                borderColor: '#B5B5B8',
                borderWidth: 1,
                callbacks: {
                  label: function (context: any) {
                    return `${context.label}: ${context.parsed}`;
                  },
                  title: () => '',
                },
                position: 'nearest',
                intersect: false,
              },
            },
            elements: {
              arc: {
                borderWidth: 0,
              },
            },
          },
          // plugins: [dataLabelsPlugin],
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <span
        style={{
          display: 'block',
          textAlign: 'right',
          // marginTop: '8px',
          fontFamily: 'Pretendard',
          fontSize: '16px',
          fontWeight: 700,
          color: '#212529',
        }}
      >
        총&nbsp;
        <span className='point' style={{ color: '#18AFBA' }}>
          100
        </span>
        명<button className='tab_total_btn'>전체보기</button>
      </span>
      <div style={{ position: 'relative', height: '100px' }}>
        <canvas ref={chartRef} />
      </div>
    </div>
  );
};

export default PieChartPublish;
