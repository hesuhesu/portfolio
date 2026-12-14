import ReactApexChart from 'react-apexcharts';

const TotalTraineeChart = ({
  STUDENT_ACTIVITY_ON_COUNT,
  STUDENT_ACTIVITY_OFF_COUNT,
}) => {
  console.log(
    'price : ',
    STUDENT_ACTIVITY_ON_COUNT,
    STUDENT_ACTIVITY_OFF_COUNT,
  );
  if (!STUDENT_ACTIVITY_ON_COUNT || !STUDENT_ACTIVITY_OFF_COUNT) {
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
        <span style={{ fontWeight: 'bold' }}>데이터를 불러오는 중입니다.</span>
        <span style={{ fontWeight: 'bold' }}>잠시만 기다려주세요.</span>
      </div>
    );
  }
  const chartOptions = {
    chart: {
      type: 'donut',
      animations: {
        enabled: false,
      },
    },
    series: [
      Number(STUDENT_ACTIVITY_ON_COUNT),
      Number(STUDENT_ACTIVITY_OFF_COUNT),
    ],
    labels: ['수련생', '휴관생'],
    legend: {
      show: false,
    },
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
              label: '전체',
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
              formatter: () =>
                (
                  Number(STUDENT_ACTIVITY_ON_COUNT) +
                  Number(STUDENT_ACTIVITY_OFF_COUNT)
                ).toString(),
              offsetY: 15,
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 0,
      colors: ['#ffffff'],
    },
    states: {
      hover: {
        filter: {
          type: 'none',
        },
      },
    },
    tooltip: {
      enabled: false,
    },
  };

  return (
    <div className="total_trainee_container">
      <div className="total_trainee_chart">
        <ReactApexChart
          options={chartOptions}
          series={[
            Number(STUDENT_ACTIVITY_ON_COUNT),
            Number(STUDENT_ACTIVITY_OFF_COUNT),
          ]}
          type="donut"
          width={175}
          height={175}
        />
      </div>
      <div className="total_trainee_legend">
        <div className="total_trainee_item">
          <div className="d-flex align-items-center">
            <div className="total_trainee_dot dot_blue"></div>
            <div className="total_trainee_label">수련생</div>
          </div>
          <div className="total_trainee_count">
            {Number(STUDENT_ACTIVITY_ON_COUNT)}
          </div>
        </div>
        <div className="total_trainee_item">
          <div className="d-flex align-items-center">
            <div className="total_trainee_dot dot_gray"></div>
            <div className="total_trainee_label">휴관생</div>
          </div>
          <div className="total_trainee_count">
            {Number(STUDENT_ACTIVITY_OFF_COUNT)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalTraineeChart;
