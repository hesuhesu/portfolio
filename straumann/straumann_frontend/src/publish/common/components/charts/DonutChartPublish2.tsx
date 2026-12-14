import { ApexOptions } from 'apexcharts';
import ReactApexChart from 'react-apexcharts';

const DonutChartPublish2 = () => {
  // 더미 데이터
  const series = [35, 25, 20, 10, 6, 4];

  const options: ApexOptions = {
    chart: {
      type: 'donut',
      id: 'custom-donut-chart',
    },
    labels: [
      '서울스마일치과',
      '연세치과의원',
      '강남화이트치과',
      '청담덴탈클리닉',
      '센텀플란트치과',
      '기타',
    ],
    colors: ['#1B829A', '#1CA1BB', '#16958A', '#1CBEB1', '#1676E1', '#1663B8'],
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

export default DonutChartPublish2;
