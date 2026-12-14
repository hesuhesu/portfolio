import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const DonutChartPublish1 = () => {
  // 더미 데이터
  const series = [35, 25, 20, 10, 6, 4];

  const options: ApexOptions = {
    chart: {
      type: 'donut',
      id: 'custom-donut-chart',
    },
    labels: [
      'BLT Surgical Kit',
      'RC Cover Screw 4.5',
      'TL Ø4.1×10',
      'RC Ti-Base',
      'RC Heal Cap 4.5',
      '기타',
    ],
    colors: ['#3A4352', '#FF5A34', '#FDC246', '#85C952', '#0290AF', '#AFB8BF'],
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
          labels: {
            show: false,
          },
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    legend: {
      position: 'bottom',

      formatter: function (seriesName, opts) {
        const value = opts.w.globals.series[opts.seriesIndex];

        return `
      <div class="donut-legend-item">
        <span class="legend-label">${seriesName}</span>
        <div class="legend-value"><span class="point">${value}</span>%</div>
      </div>
    `;
      },
    },
    tooltip: {
      cssClass: 'donut-tooltip',
      style: {
        fontFamily: 'inherit',
      },
    },
  };

  return (
    <div>
      <ReactApexChart
        options={options}
        series={series}
        type='donut'
        height={270}
        width='100%'
      />
    </div>
  );
};

export default DonutChartPublish1;
