import ReactApexChart from 'react-apexcharts';
import { useTranslation } from 'react-i18next';

const TotalTraineeChart = ({ STUDENT_ACTIVITY_ON_COUNT, STUDENT_ACTIVITY_OFF_COUNT }) => {
  const { t } = useTranslation();

  const fixedOnCount = Number(STUDENT_ACTIVITY_ON_COUNT) || 0;
  const fixedOffCount = Number(STUDENT_ACTIVITY_OFF_COUNT) || 0;
  const totalCount = fixedOnCount + fixedOffCount;

  const chartOptions = {
    chart: {
      type: 'donut',
      animations: { enabled: false },
    },
    series: [fixedOnCount, fixedOffCount],
    labels: ['수련생', '휴관생'],
    legend: { show: false },
    colors: ['#62D0FF', '#EEEEEE'],
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
          labels: {
            show: true,
            total: {
              show: true,
              showAlways: true,
              label: t('allLabel'),
              color: '#666666',
              fontSize: '16px',
              fontWeight: 700,
              offsetY: -15,
            },
            value: {
              show: true,
              color: '#060606',
              fontSize: '22px',
              fontWeight: 700,
              formatter: () => totalCount.toString(),
              offsetY: 15,
            },
          },
        },
      },
    },
    dataLabels: { enabled: false },
    stroke: {
      show: true,
      width: 0,
      colors: ['#ffffff'],
    },
    states: {
      hover: {
        filter: { type: 'none' },
      },
    },
    tooltip: { enabled: false },
  };

  return (
    <div className="total_trainee_container">
      <div className="total_trainee_chart">
        <ReactApexChart
          options={chartOptions}
          series={[fixedOnCount, fixedOffCount]}
          type="donut"
          width={175}
          height={175}
        />
      </div>
      <div className="total_trainee_legend">
        <div className="total_trainee_item">
          <div className="d-flex align-items-center">
            <div className="total_trainee_dot dot_blue"></div>
            <div className="total_trainee_label"> {t('student')} </div>
          </div>
          <div className="total_trainee_count">{fixedOnCount}</div>
        </div>
        <div className="total_trainee_item">
          <div className="d-flex align-items-center">
            <div className="total_trainee_dot dot_gray"></div>
            <div className="total_trainee_label"> {t('inactiveStudent')} </div>
          </div>
          <div className="total_trainee_count">{fixedOffCount}</div>
        </div>
      </div>
    </div>
  );
};

export default TotalTraineeChart;
