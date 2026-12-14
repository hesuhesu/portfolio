import { ApexOptions } from 'apexcharts';
import {
  bindResponserBarXAxisLabelHover,
  buildChartXAxisLabels,
  enhanceResponserBarXAxisLabels,
  getChartXAxisLabelPaddingBottom,
  getResponserBarColumnWidth,
  toDisplayCategories,
} from './chartAxisLabelUtils';

type GridPadding = {
  left: number;
  right: number;
};

const runXAxisLabelPostRender = (
  chart: { el?: Element | null },
  categories: string[],
): void => {
  if (!(chart.el instanceof Element)) return;
  enhanceResponserBarXAxisLabels(chart.el, categories);
  bindResponserBarXAxisLabelHover(chart.el, categories);
};

export const buildResponserBarChartOptions = (
  categories: string[],
  chartId: string,
  gridPadding: GridPadding,
): ApexOptions => ({
  chart: {
    fontFamily: "'Pretendard', sans-serif",
    id: chartId,
    parentHeightOffset: 0,
    offsetX: 0,
    offsetY: 0,
    toolbar: { show: false },
    zoom: { enabled: false },
    events: {
      mounted: (chart) => {
        chart.windowResize();
        requestAnimationFrame(() => runXAxisLabelPostRender(chart, categories));
        setTimeout(() => runXAxisLabelPostRender(chart, categories), 80);
        setTimeout(() => runXAxisLabelPostRender(chart, categories), 200);
        setTimeout(() => runXAxisLabelPostRender(chart, categories), 400);
      },
      updated: (chart) => {
        chart.windowResize();
        requestAnimationFrame(() => runXAxisLabelPostRender(chart, categories));
        setTimeout(() => runXAxisLabelPostRender(chart, categories), 80);
        setTimeout(() => runXAxisLabelPostRender(chart, categories), 200);
      },
    },
  },
  states: {
    hover: { filter: { type: 'none' } },
    active: { filter: { type: 'none' } },
  },
  stroke: { width: 0 },
  plotOptions: {
    bar: {
      columnWidth: getResponserBarColumnWidth(categories.length),
      borderRadius: 4,
      borderRadiusApplication: 'end',
      dataLabels: { position: 'top' },
    },
  },
  fill: {
    type: 'gradient',
    gradient: {
      type: 'vertical',
      shadeIntensity: 1,
      opacityFrom: 1,
      opacityTo: 1,
      colorStops: [
        { offset: 0, color: '#FFE3A2', opacity: 1 },
        { offset: 100, color: '#FFB200', opacity: 1 },
      ],
    },
  },
  colors: ['#FFB200'],
  dataLabels: {
    enabled: categories.length > 0,
    formatter: (val) => `${val}`,
    style: {
      fontSize: '12px',
      fontWeight: 500,
      fontFamily: "'Pretendard', sans-serif",
      colors: ['#282828'],
    },
    background: { enabled: false },
    offsetY: -25,
    textAnchor: 'middle',
  },
  xaxis: {
    categories: toDisplayCategories(categories),
    axisBorder: {
      show: true,
      color: '#A2A2A2',
      offsetX: 0,
      offsetY: 0,
    },
    axisTicks: { show: false },
    labels: buildChartXAxisLabels(categories),
  },
  yaxis: {
    min: 0,
    max: 120,
    show: false,
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  grid: {
    show: false,
    padding: {
      top: 0,
      bottom: getChartXAxisLabelPaddingBottom(categories),
      left: gridPadding.left,
      right: gridPadding.right,
    },
  },
  legend: { show: false },
  tooltip: { enabled: false },
});
