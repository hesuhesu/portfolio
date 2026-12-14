import { ApexOptions } from 'apexcharts';
import { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import { GetDashboardMonthMaterialForm } from '../../../interfaces/대시보드';

const DonutChart1 = ({ data }: { data: GetDashboardMonthMaterialForm[] }) => {
  const truncate = (str: string, max = 12) => {
    if (!str) return '';
    return str.length > max ? str.slice(0, max) + '...' : str;
  };

  const processed = useMemo(() => {
    if (!data || data.length === 0)
      return { labels: [], rawLabels: [], series: [] };

    const sorted = [...data].sort(
      (a, b) => b.totalOrderPrice - a.totalOrderPrice,
    );

    const top5 = sorted.slice(0, 5);
    const rest = sorted.slice(5);

    const restSum = rest.reduce((sum, item) => sum + item.totalOrderPrice, 0);

    const total = sorted.reduce((sum, item) => sum + item.totalOrderPrice, 0);

    const rawLabels = [
      ...top5.map((item) => item.description ?? '이름없음'),
      ...(restSum > 0 ? ['기타'] : []),
    ];

    const rawValues = [
      ...top5.map((item) => item.totalOrderPrice),
      ...(restSum > 0 ? [restSum] : []),
    ];

    const labels = rawLabels.map((label) => truncate(label, 12));

    const series = [
      ...top5.map((item) =>
        Number(((item.totalOrderPrice / total) * 100).toFixed(1)),
      ),
      ...(restSum > 0 ? [Number(((restSum / total) * 100).toFixed(1))] : []),
    ];

    return { labels, rawLabels, rawValues, series };
  }, [data]);

  const options: ApexOptions = {
    chart: {
      type: 'donut',
      id: 'custom-donut-chart',
    },
    labels: processed.labels,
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
      y: {
        title: {
          formatter: function (_, opts) {
            return processed.rawLabels[opts.seriesIndex];
          },
        },
        formatter: function (val, opts) {
          const value = processed.rawValues?.[opts.seriesIndex];
          return `: ${value?.toLocaleString()}원 (${val}%)`;
        },
      },
    },
  };

  return (
    <div>
      {processed.series.length > 0 && (
        <ReactApexChart
          options={options}
          series={processed.series}
          type='donut'
          height={270}
          width='100%'
        />
      )}
    </div>
  );
};

export default DonutChart1;
