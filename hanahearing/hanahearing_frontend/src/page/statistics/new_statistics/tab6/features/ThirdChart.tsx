import { useMemo } from 'react';
import { GetNewStatisticsChartProfitAnalysisForm } from '../../../../../auto_interfaces/신규통계컨트롤러';
import StatsChartTab63 from '../../../../../common/component/chart/StatsChartTab63';

const ThirdChart = ({
  getNewStatisticsChartProfitAnalysis,
}: {
  getNewStatisticsChartProfitAnalysis: GetNewStatisticsChartProfitAnalysisForm[];
}) => {
  const chartData = useMemo(() => {
    const list = getNewStatisticsChartProfitAnalysis ?? [];

    return {
      labels: list.map((item) => item.period),

      sales: list.map((item) => Number(item.totalSales || 0) / 1_00_00),

      grossProfit: list.map((item) => Number(item.grossProfit || 0) / 1_00_00),

      sgaExpense: list.map((item) => Number(item.sgaExpense || 0) / 1_00_00),

      netProfit: list.map((item) => Number(item.netProfit || 0) / 1_00_00),
    };
  }, [getNewStatisticsChartProfitAnalysis]);
  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <h3 className="card_heading">월간 / 주간 4단계 손익 추이</h3>
          <div className="myaccordion_toolbar">
            <span className="f-12 color-70 f-regular">단위 만원</span>
          </div>
        </div>
        <div className="myaccordion_content light">
          <div className="charts_bg_wrap">
            <StatsChartTab63 chartData={chartData} />
          </div>
        </div>
      </div>
    </>
  );
};

export default ThirdChart;
