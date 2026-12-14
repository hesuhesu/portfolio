import { useMemo } from 'react';
import { GetNewStatisticsChartProfitAnalysisForm } from '../../../../../auto_interfaces/신규통계컨트롤러';
import StatsChartTab62 from '../../../../../common/component/chart/StatsChartTab62';

const SecondChart = ({
  getNewStatisticsChartProfitAnalysis,
}: {
  getNewStatisticsChartProfitAnalysis: GetNewStatisticsChartProfitAnalysisForm[];
}) => {
  const chartData = useMemo(() => {
    const list = getNewStatisticsChartProfitAnalysis ?? [];

    const labels = list.map((item) => item.period);

    const profitData = list.map((item) => {
      const value = Number(item.netProfit || 0) / 1_00_00;
      return value > 0 ? value : null;
    });

    const lossData = list.map((item) => {
      const value = Number(item.netProfit || 0) / 1_00_00;
      return value < 0 ? value : null;
    });

    return {
      labels,
      profitData,
      lossData,
    };
  }, [getNewStatisticsChartProfitAnalysis]);

  return (
    <div className="myaccordion active mb-20px">
      <div className="myaccordion_header">
        <h3 className="card_heading">순이익 추이</h3>
        <div className="myaccordion_toolbar">
          <span className="f-12 color-70 f-regular">단위 만원</span>
        </div>
      </div>

      <div className="myaccordion_content light">
        <div className="charts_bg_wrap">
          <StatsChartTab62 chartData={chartData} />
        </div>
      </div>
    </div>
  );
};

export default SecondChart;
