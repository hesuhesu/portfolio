import { Line } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import { Chart as ChartJS, registerables } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
ChartJS.register(...registerables);

export const BarChartHorizontal = () => {
  const labels = ['3', '2'];
  const data = {
    labels: ['객관식 응답 1', '문항 제목 2'],
    datasets: [
      {
        yAxisID: 'left-y-axis',
        type: 'bar',
        label: 'Sentence Split',
        borderColor: ['#fff', '#fff'],
        backgroundColor: ['#32B5C9', '#32B5C9'],
        borderWidth: 0,
        borderRadius: 5,
        fill: true,
        barThickness: 23,
        data: [3, 2],
        datalabels: {
          align: 'end',
          anchor: 'end',
        },
      },
    ],
  };

  const options = {
    indexAxis: 'y',
    plugins: {
      legend: {
        display: false,
      },
      datalabels: {
        color: '#444',
        display: true,
        formatter: (value, ctx) => {
          return labels[ctx.dataIndex];
        },
        font: {
          weight: '500',
          size: '12px',
        },
      },
    },
    fill: false,
    interaction: {
      intersect: false,
    },
    radius: 0,
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        min: 0,
        max: 4,
        border: {
          color: '#fff',
        },
        ticks: {
          maxTicksLimit: 6,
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
            size: '12px',
            fontFamily: 'Pretendard-Medium',
          },
        },
      },
    },
    // plugins: [ChartDataLabels]
  };
  return (
    <Line
      id="barchart"
      data={data}
      options={options}
      plugins={[ChartDataLabels]}
    />
  );
};

export default BarChartHorizontal;
