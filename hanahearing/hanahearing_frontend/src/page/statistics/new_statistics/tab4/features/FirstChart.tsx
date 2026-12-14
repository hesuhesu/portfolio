import StatsChartTab41 from '../../../../../common/component/chart/StatsChartTab41';
import { GetNewStatisticsChartHqRevenueForm } from '../../../../../auto_interfaces/신규통계컨트롤러';
import { useMemo, useState } from 'react';

const FirstChart = ({
  getNewStatisticsChartHqRevenue,
}: {
  getNewStatisticsChartHqRevenue: GetNewStatisticsChartHqRevenueForm[];
}) => {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [sortKey, setSortKey] = useState<
    'hqOperatingProfit' | 'logisticsMargin' | 'royalty' | 'totalSales'
  >('hqOperatingProfit');

  const chartData = useMemo(() => {
    const list = [...(getNewStatisticsChartHqRevenue ?? [])];

    list.sort((a, b) => {
      const aValue = Number(a[sortKey] || 0);
      const bValue = Number(b[sortKey] || 0);

      return sortOrder === 'desc' ? bValue - aValue : aValue - bValue;
    });

    return {
      labels: list.map((item) => item.centerName),
      logisticsMargin: list.map(
        (item) => Number(item.logisticsMargin || 0) / 10000,
      ),
      royalty: list.map((item) => Number(item.royalty || 0) / 10000),
      hqProfit: list.map((item) => Number(item.hqOperatingProfit || 0) / 10000),
      totalSales: list.map((item) => Number(item.totalSales || 0) / 10000),
    };
  }, [getNewStatisticsChartHqRevenue, sortKey, sortOrder]);
  return (
    <>
      <div className="myaccordion active mb-20px">
        <div className="myaccordion_header">
          <h3 className="card_heading">
            가맹점 전체 본사 수익 분석
            <span className="sub_point">27개점</span>
          </h3>
          <div className="myaccordion_toolbar">
            <div className="frm_row">
              <label
                htmlFor=""
                className="form-label frm_label w-fit me-20px"
                onClick={() =>
                  setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))
                }
              >
                <img
                  src={
                    process.env.PUBLIC_URL +
                    `/assets/icons/${sortOrder === 'desc' ? 'ico_down' : 'ico_up'}.svg`
                  }
                  alt=""
                  className="me-4px"
                />
                차순
              </label>
              <select
                className="form-select w-120px"
                value={sortKey}
                onChange={(e) =>
                  setSortKey(
                    e.target.value as
                      | 'hqOperatingProfit'
                      | 'logisticsMargin'
                      | 'royalty'
                      | 'totalSales',
                  )
                }
              >
                <option value="hqOperatingProfit">영업이익</option>
                <option value="logisticsMargin">물류마진</option>
                <option value="royalty">로열티</option>
                <option value="totalSales">매출</option>
              </select>
            </div>
          </div>
        </div>
        <div className="myaccordion_content light">
          <div className="charts_bg_wrap pd-30">
            <div className="chart_title">
              <div
                className="guide_tooltip_icon"
                data-tooltip-id="table-tooltip"
                data-tooltip-content={`물류마진 : 가맹점의 매입금 – 제조사 공급가\n로열티 : 가맹점이 상품 매입마다 로열티가 포함됨\n본사 영업이익 : 물류마진 + 로열티 + 광고비\n가맹점 매출 : 고객에게 판매한 매출액`}
              >
                !
              </div>
              영업이익 =<span>(물류마진 + 로열티 + 가맹점 매출)</span>
            </div>
            <StatsChartTab41 chartData={chartData} />
          </div>
        </div>
      </div>
    </>
  );
};

export default FirstChart;
