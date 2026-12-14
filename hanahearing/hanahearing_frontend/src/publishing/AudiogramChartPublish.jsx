import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Image } from 'react-bootstrap';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
);

const frequencies = [
  null,
  '125',
  '250',
  '500',
  '1000',
  '2000',
  '4000',
  '8000',
  null,
]; // Hz
const hearingThresholds1 = [null, 65, 60, 65, 48, 52, 41, 62, null]; // example dB HL values 1
const hearingThresholds2 = [null, 65, 69, 62, 70, 65, 60, 62, null]; // example dB HL values 2

const backgroundPlugin = {
  id: 'audiogramBackground',
  beforeDraw: (chart) => {
    const {
      ctx,
      chartArea: { top, bottom, left, right },
      scales: { y },
    } = chart;

    const ranges = [
      { from: -10, to: 0, color: '#fff' }, // Normal
      { from: 1, to: 20, color: '#F0FBFF' }, // Normal
      { from: 20, to: 40, color: '#F6FFF3' }, // Mild
      { from: 40, to: 55, color: '#FFF6D2' }, // Moderate
      { from: 55, to: 70, color: '#FFE9C8' }, // Severe
      { from: 70, to: 90, color: '#FFD2D2' }, // Profound
      { from: 90, to: 110, color: '#D9B3C6' }, // Profound
    ];

    ranges.forEach(({ from, to, color }) => {
      const yFrom = y.getPixelForValue(from);
      const yTo = y.getPixelForValue(to);

      ctx.fillStyle = color;
      ctx.fillRect(left, yTo, right - left, yFrom - yTo);
    });

    ctx.save();
    ctx.strokeStyle = '#888888'; // border color
    ctx.lineWidth = 1; // border thickness
    ctx.strokeRect(left, top, right - left, bottom - top);
    ctx.restore();
  },
};

const AudiogramChartPublish = ({
  titlesFontSize = 14,
  labelsFontSize = 12,
}) => {
  const data = {
    labels: frequencies,
    datasets: [
      {
        label: '주파수(Hz)',
        data: hearingThresholds1,
        fill: false,
        tension: 0.3,
        borderColor: '#FF5D5D',
        backgroundColor: '#FF5D5D',
        pointRadius: 4.1,
        hoverRadius: 4.1,
        pointStyle: 'circle',
        backgroundColor: 'rgba(0, 0, 0 , 0)',
        borderWidth: 1,
      },
      {
        label: '주파수(Hz)',
        data: hearingThresholds2,
        fill: false,
        tension: 0.3,
        borderColor: '#609AFF',
        backgroundColor: '#609AFF',
        pointRadius: 4.1,
        hoverRadius: 4.1,
        pointStyle: 'crossRot',
        backgroundColor: 'rgba(0, 0, 0 , 0)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      // legend: {
      //     display: false
      // },
      legend: {
        display: false,
      },
      datalabels: {
        color: '#f00',
        display: true,
        formatter: (value, ctx) => {
          return labels[ctx.dataIndex];
        },
        anchor: 'center',
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        grid: {
          drawTicks: false,
          tickLength: 0,
          clip: false,
          // color: '#BDBDBD',
          lineWidth: 1,
          color: (context) => {
            if (context.index === 0 || context.index === 13) {
              return 'transparent';
            }
            return '#BDBDBD'; // default color
          },
        },
        border: {
          display: false,
        },
        min: -10,
        max: 120,
        reverse: true, // Audiograms have lower values (better hearing) at top
        title: {
          display: true,
          text: '강도 (dB)',
          color: '#222',
          font: {
            size: titlesFontSize,
          },
        },
        ticks: {
          padding: 10,
          stepSize: 10,
          color: '#777',
          font: {
            size: labelsFontSize,
          },
        },
      },
      x: {
        position: 'top', // 👈 This moves the X-axis to the top
        grid: {
          drawTicks: false,
          tickLength: 0,
          clip: false,
          lineWidth: 1,
          color: (context) => {
            if (context.index === 3) {
              return '#888888';
            }
            return '#BDBDBD'; // default color
          },
        },
        border: {
          display: false,
        },
        title: {
          display: true,
          text: '주파수(Hz)',
          color: '#222',
          font: {
            size: titlesFontSize,
          },
        },
        ticks: {
          padding: 5,
          color: '#777',
          font: {
            size: labelsFontSize,
          },
        },
      },
    },
  };

  return <Line data={data} options={options} plugins={[backgroundPlugin]} />;
};

export default AudiogramChartPublish;
