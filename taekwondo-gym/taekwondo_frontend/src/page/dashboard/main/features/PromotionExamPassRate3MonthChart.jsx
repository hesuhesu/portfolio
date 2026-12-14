import ReactApexChart from 'react-apexcharts';
import { useTranslation } from 'react-i18next';

const PromotionExamPassRate3MonthChart = ({ a }) => {

  const { t } = useTranslation();

  if (!Array.isArray(a)) {
    return (
      <div
        style={{
          display: 'flex',
          padding: '50px',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontWeight: 'bold' }}> {t('lodingComment1')} </span>
        <span style={{ fontWeight: 'bold' }}> {t('lodingComment2')} </span>
      </div>
    );
  }

  const series = [
    {
      name: 'Inflation',
      data: [
        Number(a?.[0]?.PASS_OK_PERCENT),
        Number(a?.[1]?.PASS_OK_PERCENT),
        Number(a?.[2]?.PASS_OK_PERCENT),
      ],
    },
  ];

  const options = {
    chart: { type: 'bar', height: 280, toolbar: { show: false } },
    colors: ['#D3F2FF', '#D3F2FF', '#62D0FF'],
    plotOptions: {
      bar: {
        distributed: true,
        borderRadius: 8,
        columnWidth: '32%',
        dataLabels: { position: 'top' },
      },
    },
    dataLabels: {
      enabled: true,
      offsetY: -30,
      style: {
        fontSize: '16px',
        fontWeight: 700,
        colors: ['#666666', '#666666', '#009CDE'],
      },
    },
    xaxis: {
      categories: [
        t('monthSuffix', { month: a[0].MONTH }),
        t('monthSuffix', { month: a[1].MONTH }),
        t('currentMonth')
      ],
      labels: {
        style: {
          colors: ['#666666', '#666666', '#009CDE'],
          fontSize: '16px',
        },
      },
    },
    yaxis: {
      max: 120,
      labels: { show: false },
    },
    grid: {
      padding: { top: -20, bottom: -10 },
      show: false,
    },
  };

  return (
    <div className="promotion_exam_pass_rate">
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        height={280}
      />
    </div>
  );
};

export default PromotionExamPassRate3MonthChart;
