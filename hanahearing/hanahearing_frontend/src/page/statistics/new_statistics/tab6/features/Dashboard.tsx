import { useMemo } from 'react';
import { GetNewStatisticsChartProfitAnalysisForm } from '../../../../../auto_interfaces/신규통계컨트롤러';
import { formatMillionsKo } from '../../../../../common/utils/formater';

const Dashboard = ({
  getNewStatisticsChartProfitAnalysis,
}: {
  getNewStatisticsChartProfitAnalysis: GetNewStatisticsChartProfitAnalysisForm[];
}) => {
  const summary = useMemo(() => {
    const list = getNewStatisticsChartProfitAnalysis ?? [];

    const totalSales = list.reduce(
      (sum, item) => sum + Number(item.totalSales || 0),
      0,
    );

    const totalCost = list.reduce(
      (sum, item) => sum + Number(item.totalCost || 0),
      0,
    );

    const netProfit = list.reduce(
      (sum, item) => sum + Number(item.netProfit || 0),
      0,
    );

    const totalProfitRate =
      totalSales !== 0 ? (netProfit / totalSales) * 100 : 0;

    return {
      totalSales,
      totalCost,
      netProfit,
      totalProfitRate,
    };
  }, [getNewStatisticsChartProfitAnalysis]);

  return (
    <>
      <div className="tab6_top">
        <article className="tab6_top_item blue">
          <div className="top_sec">
            <b>총 매출액</b> 단위 만원
          </div>
          <div className="bottom">
            <div className="icon" />
            <div className="price">
              <b>{formatMillionsKo(summary.totalSales)}</b>
              만원
            </div>
          </div>
        </article>

        <article className="tab6_top_item green">
          <div className="top_sec">
            <b>총 비용</b> 단위 만원
          </div>
          <div className="bottom">
            <div className="icon" />
            <div className="price">
              <b>{formatMillionsKo(summary.totalCost)}</b>
              만원
            </div>
          </div>
        </article>

        <article className="tab6_top_item orange">
          <div className="top_sec">
            <b>총 순수익</b> 단위 만원
          </div>
          <div className="bottom">
            <div className="icon" />
            <div className="price">
              <b>{formatMillionsKo(summary.netProfit)}</b>
              만원
            </div>
          </div>
        </article>

        <article className="tab6_top_item yellow">
          <div className="top_sec">
            <b>이익률</b> 단위 퍼센트
          </div>
          <div className="bottom">
            <div className="icon" />
            <div className="price">
              <b>{summary.totalProfitRate.toFixed(1)}</b>%
            </div>
          </div>
        </article>
      </div>
    </>
  );
};

export default Dashboard;
