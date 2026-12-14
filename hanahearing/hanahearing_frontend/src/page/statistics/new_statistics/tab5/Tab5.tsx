import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { TabContent } from 'react-bootstrap';
import { useGetNewStatisticsChartFranchiseAvgNetProfit } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartFranchiseAvgNetProfit';
import { useGetNewStatisticsChartFranchiseAvgSales } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartFranchiseAvgSales';
import StatsChartTab51 from '../../../../common/component/chart/StatsChartTab51';
import StatsChartTab52 from '../../../../common/component/chart/StatsChartTab52';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import TabFilter from '../tab1/features/TabFilter';

type Tab5SearchParams = {
  startDate: string;
  endDate: string;
};

const defaultTab5SearchParams: Tab5SearchParams = {
  startDate: dayjs().subtract(5, 'month').startOf('month').format('YYYY-MM-DD'),
  endDate: dayjs().endOf('month').format('YYYY-MM-DD'),
};

const Tab5 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultTab5SearchParams,
    [],
    false,
    true,
  );
  const form = useForm<Tab5SearchParams>({
    defaultValues: {
      startDate: searchParams.startDate || defaultTab5SearchParams.startDate,
      endDate: searchParams.endDate || defaultTab5SearchParams.endDate,
    },
  });
  // 검색 버튼을 누른 시점의 기간으로 조회를 실행한다.
  const [queryDate, setQueryDate] = useState<Tab5SearchParams>({
    ...defaultTab5SearchParams,
    ...searchParams,
  });

  useEffect(() => {
    if (!searchParams.startDate || !searchParams.endDate) {
      return;
    }
    form.setValue('startDate', searchParams.startDate);
    form.setValue('endDate', searchParams.endDate);
    setQueryDate({
      startDate: searchParams.startDate,
      endDate: searchParams.endDate,
    });
  }, [form, searchParams.endDate, searchParams.startDate]);

  const { data: franchiseAvgSalesData, isLoading: franchiseAvgSalesLoading } =
    useGetNewStatisticsChartFranchiseAvgSales(queryDate);
  const {
    data: franchiseAvgNetProfitData,
    isLoading: franchiseAvgNetProfitLoading,
  } = useGetNewStatisticsChartFranchiseAvgNetProfit(queryDate);

  return (
    <>
      <TabFilter string={'tab5'} />
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  기간
                </label>
                <RangeDatepicker
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  value={form.watch('startDate') ?? ''}
                  valueEnd={form.watch('endDate') ?? ''}
                  onChange={(value) => {
                    form.setValue('startDate', value);
                  }}
                  onChangeEnd={(value) => {
                    form.setValue('endDate', value);
                  }}
                  showButtons={true}
                />
              </div>
            </div>
          </div>
          <button
            className="btn btn-success color-2 w-80px btn_sm"
            onClick={() => {
              searchParamsNavigation(
                'statistics/new-statistics/tab5',
                {
                  ...searchParams,
                  startDate: form.getValues('startDate'),
                  endDate: form.getValues('endDate'),
                },
                false,
              );
              setQueryDate({
                startDate: form.getValues('startDate'),
                endDate: form.getValues('endDate'),
              });
            }}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
              alt=""
            />
            검색
          </button>
        </div>
      </div>
      <TabContent>
        <div className="myaccordion active mb-20px">
          <div className="myaccordion_header">
            <h3 className="card_heading">점포별 평균 매출 비교</h3>
            <div className="myaccordion_toolbar">
              <span className="f-12 color-70 f-regular">단위 만원</span>
            </div>
          </div>
          <div className="myaccordion_content light">
            <div className="charts_bg_wrap">
              <StatsChartTab51
                chartData={franchiseAvgSalesData ?? []}
                isLoading={franchiseAvgSalesLoading}
              />
            </div>
          </div>
        </div>
        <div className="myaccordion active">
          <div className="myaccordion_header">
            <h3 className="card_heading">직영매출순익비교</h3>
            <div className="myaccordion_toolbar">
              <span className="f-12 color-70 f-regular">단위 만원</span>
            </div>
          </div>
          <div className="myaccordion_content light">
            <div className="charts_bg_wrap">
              <StatsChartTab52
                chartData={franchiseAvgNetProfitData ?? []}
                isLoading={franchiseAvgNetProfitLoading}
              />
            </div>
          </div>
        </div>
      </TabContent>
    </>
  );
};

export default Tab5;
