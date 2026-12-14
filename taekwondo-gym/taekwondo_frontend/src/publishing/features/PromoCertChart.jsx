import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useTranslation } from 'react-i18next';

const PromoCertChart = ({ data }) => { // props 구조 분해 할당으로 data를 직접 받도록 수정

  const { t } = useTranslation();
  const [issuedCount, setIssuedCount] = useState(0);
  const [remainingCount, setRemainingCount] = useState(9999999999);

  useEffect(() => {
    setIssuedCount(data?.USE_BDG_CNT || 0);
    if (data?.SRVC_TYPE === 'A'){
      setRemainingCount(9999999999);
      return;
    }
    setRemainingCount(data?.SRVC_BDG_CNT); 
  },[data]);

  const chartOptions = {
    chart: {
      type: 'donut',
      height: '100%',
      animations: {
        enabled: false,
      },
    },
    legend: {
      show: false,
    },
    colors: ['#62D0FF', '#EEEEEE'],
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
          labels: {
            show: true, // 라벨 자체는 보여주되, total과 value의 내용을 숨김
            total: {
              show: false, // total 라벨을 숨김.
              formatter: () => '', // 내용도 비워둠.
            },
            value: {
              show: false,
              formatter: () => '', 
              showAlways: false, // showAlways도 false로 설정하여 확실히 숨김.
            },
            name: {
              show: false,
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
    <div className="PromoCertChart_container" style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div className="PromoCertChart_chart" style={{ aspectRatio: '1/1', width: '100%', height: '100%' }}>
        <ReactApexChart
          options={chartOptions}
          series={[remainingCount, issuedCount]}
          type="donut"
          width="100%"
          height="100%"
        />
      </div>
      {/* 차트 위에 겹쳐질 커스텀 텍스트 */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          color: '#060606',
          fontSize: '16px',
          fontWeight: 700,
          lineHeight: '1.2', // 줄 간격 조절
        }}
      >
        {data?.SRVC_TYPE === 'A' ? <><div>{t('unlimited')}</div></> : <><div>{issuedCount} / </div>
        <div>{remainingCount}</div></>}
      </div>
    </div>
  );
};

export default PromoCertChart;