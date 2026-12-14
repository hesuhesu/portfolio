import { useMemo } from 'react';
import { GetNewStatisticsChartProfitAnalysisForm } from '../../../../../auto_interfaces/신규통계컨트롤러';
import StatsChartTab61 from '../../../../../common/component/chart/StatsChartTab61';

const FirstChart = ({
  getNewStatisticsChartProfitAnalysis,
}: {
  getNewStatisticsChartProfitAnalysis: GetNewStatisticsChartProfitAnalysisForm[];
}) => {
  const chartData = useMemo(() => {
    const list = getNewStatisticsChartProfitAnalysis ?? [];

    return {
      labels: list.map((item) => item.period),
      revenue: list.map((item) => Number(item.totalSales || 0) / 10000),
      totalCost: list.map((item) => Number(item.totalCost || 0) / 10000),
    };
  }, [getNewStatisticsChartProfitAnalysis]);

  return (
    <div className="myaccordion active mb-20px">
      <div className="myaccordion_header">
        <h3 className="card_heading">매출 및 비용 추이</h3>
        <div className="myaccordion_toolbar">
          <span className="f-12 color-70 f-regular">단위 만원</span>
        </div>
      </div>
      <div className="myaccordion_content light">
        <div className="charts_bg_wrap">
          <StatsChartTab61 chartData={chartData} />
        </div>
      </div>
    </div>
  );
};

export default FirstChart;
