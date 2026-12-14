import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, registerables } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

ChartJS.register(...registerables);

/**
 * @param {{ label: string; surveyOptionId: number; count: number }[]} optionRows
 * @param {(p: { surveyOptionId: number; label: string }) => void} [onOptionClick]
 */
export const BarChartHorizontal = ({ optionRows = [], onOptionClick }) => {
  const labels = optionRows.map((r) => r.label);
  const counts = optionRows.map((r) => r.count);

  const data = {
    labels,
    datasets: [
      {
        yAxisID: 'left-y-axis',
        type: 'bar',
        label: '응답 수',
        backgroundColor: '#32B5C9',
        borderRadius: 5,
        barThickness: 23,
        data: counts,
        datalabels: {
          align: 'end',
          anchor: 'end',
        },
      },
    ],
  };

  const options = {
    indexAxis: 'y',
    onClick: (_event, elements) => {
      if (!onOptionClick || !elements?.length) return;
      const idx = elements[0].index;
      const row = optionRows[idx];
      if (row?.surveyOptionId != null) {
        onOptionClick({
          surveyOptionId: row.surveyOptionId,
          label: row.label,
        });
      }
    },
    onHover: (_event, elements, chart) => {
      if (chart?.canvas) {
        chart.canvas.style.cursor =
          elements?.length && onOptionClick ? 'pointer' : 'default';
      }
    },
    plugins: {
      legend: {
        display: false,
      },
      datalabels: {
        color: '#444',
        display: true,
        formatter: (value) => `${value}개`,
        font: {
          weight: '500',
          size: 12,
        },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          precision: 0,
        },
      },
      'left-y-axis': {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: '#444',
          font: {
            size: 12,
            family: 'Pretendard-Medium',
          },
        },
      },
    },
  };

  return (
    <Bar
      id="barchart"
      data={data}
      options={options}
      plugins={[ChartDataLabels]}
    />
  );
};

export default BarChartHorizontal;
