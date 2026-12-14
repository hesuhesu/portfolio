import dayjs from 'dayjs';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { TabContent } from 'react-bootstrap';
import StatsChart3 from '../../../../common/component/chart/StatsChart3';
import StatsChart4 from '../../../../common/component/chart/StatsChart4';
import StatsChart5 from '../../../../common/component/chart/StatsChart5';
import { useGetNewStatisticsChartCenterCompare } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartCenterCompare';
import { useGetNewStatisticsChartCenterDetail } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartCenterDetail';
import { useGetNewStatisticsChartCostTrend } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartCostTrend';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import CostTrendAmountChart from './features/CostTrendAmountChart';
import CostTrendRateChart from './features/CostTrendRateChart';
import TabFilter from '../tab1/features/TabFilter';

type Tab2SearchParams = {
  startAt: string;
  endAt: string;
  pageNo: string;
  limit: string;
};

const defaultTab2SearchParams: Tab2SearchParams = {
  startAt: dayjs().subtract(5, 'month').startOf('month').format('YYYY-MM'),
  endAt: dayjs().endOf('month').format('YYYY-MM'),
  pageNo: '1',
  limit: '8',
};

const toYearMonth = (value: string) =>
  value ? dayjs(value).format('YYYY-MM') : '';

const Tab2 = () => {
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultTab2SearchParams, [], false, true);
  const form = useForm<Tab2SearchParams>({
    defaultValues: {
      startAt: searchParams.startAt || defaultTab2SearchParams.startAt,
      endAt: searchParams.endAt || defaultTab2SearchParams.endAt,
      pageNo: searchParams.pageNo || defaultTab2SearchParams.pageNo,
      limit: searchParams.limit || defaultTab2SearchParams.limit,
    },
  });
  const appliedParams: Tab2SearchParams = {
    startAt: searchParams.startAt || defaultTab2SearchParams.startAt,
    endAt: searchParams.endAt || defaultTab2SearchParams.endAt,
    pageNo: searchParams.pageNo || defaultTab2SearchParams.pageNo,
    limit: searchParams.limit || defaultTab2SearchParams.limit,
  };

  useEffect(() => {
    form.setValue('startAt', appliedParams.startAt);
    form.setValue('endAt', appliedParams.endAt);
    form.setValue('limit', appliedParams.limit);
    form.setValue('pageNo', appliedParams.pageNo);
  }, [
    appliedParams.endAt,
    appliedParams.limit,
    appliedParams.pageNo,
    appliedParams.startAt,
    form,
  ]);
  const {
    data: costTrendData,
    isLoading,
    isFetching,
  } = useGetNewStatisticsChartCostTrend({
    startAt: appliedParams.startAt,
    endAt: appliedParams.endAt,
  });
  const {
    data: centerCompareData,
    isLoading: centerCompareLoading,
    isFetching: centerCompareFetching,
  } = useGetNewStatisticsChartCenterCompare({
    startAt: appliedParams.startAt,
    endAt: appliedParams.endAt,
    limit: appliedParams.limit,
    pageNo: appliedParams.pageNo,
  });
  const {
    data: centerDetailList,
    isLoading: centerDetailLoading,
    isFetching: centerDetailFetching,
  } = useGetNewStatisticsChartCenterDetail({
    startAt: appliedParams.startAt,
    endAt: appliedParams.endAt,
  });

  const centerDetails = centerDetailList ?? [];
  const centerDetailBusy = centerDetailLoading || centerDetailFetching;
  const totalCount = centerCompareData?.total ?? 0;
  const parsedLimit = Math.max(
    1,
    Number(form.watch('limit') || appliedParams.limit) || 1,
  );
  const totalPages = Math.max(1, Math.ceil(totalCount / parsedLimit));
  const pageOptions = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => String(i + 1)),
    [totalPages],
  );

  useEffect(() => {
    const currentPageNo = Number(form.getValues('pageNo') || 1);
    if (currentPageNo > totalPages) {
      const nextPageNo = String(totalPages);
      form.setValue('pageNo', nextPageNo);
      setSearchParams((prev) => ({
        ...prev,
        pageNo: nextPageNo,
      }));
    }
  }, [form, setSearchParams, totalPages]);

  return (
    <>
      <TabFilter string={'tab2'} />
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  기간
                </label>
                <RangeDatepicker
                  format="month"
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  value={form.watch('startAt') ?? ''}
                  valueEnd={form.watch('endAt') ?? ''}
                  onChange={(value) =>
                    form.setValue('startAt', toYearMonth(value))
                  }
                  onChangeEnd={(value) =>
                    form.setValue('endAt', toYearMonth(value))
                  }
                  showButtons={true}
                />
              </div>
            </div>
          </div>
          <button
            className="btn btn-success color-2 w-80px btn_sm"
            onClick={() =>
              searchParamsNavigation(
                'statistics/new-statistics/tab2',
                {
                  ...searchParams,
                  startAt: form.getValues('startAt'),
                  endAt: form.getValues('endAt'),
                  pageNo: form.getValues('pageNo'),
                  limit: form.getValues('limit'),
                },
                false,
              )
            }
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
            <h3 className="card_heading">
              월별 비용 항목별 추이
              <span className="sub_point">스택차트</span>
            </h3>
            <div className="myaccordion_toolbar">
              <span className="f-12 color-70 f-regular">단위 만원</span>
            </div>
          </div>
          <div className="myaccordion_content light">
            <div className="charts_bg_wrap">
              <CostTrendAmountChart
                chartData={costTrendData ?? []}
                isLoading={isLoading || isFetching}
              />
            </div>
          </div>
        </div>

        <div className="myaccordion active mb-20px">
          <div className="myaccordion_header">
            <h3 className="card_heading">매출 대비 비용 비율 추이</h3>
          </div>
          <div className="myaccordion_content light">
            <div className="charts_bg_wrap">
              <CostTrendRateChart
                chartData={costTrendData ?? []}
                isLoading={isLoading || isFetching}
              />
            </div>
          </div>
        </div>

        <div className="myaccordion active mb-20px">
          <div className="myaccordion_header">
            <h3 className="card_heading">센터별 비용 구조 비교</h3>
            <div className="myaccordion_toolbar">
              <div className="frm_row">
                <label
                  htmlFor=""
                  className="form-label frm_label w-fit me-20px"
                >
                  개수
                </label>
                <select
                  className="form-select w-80px"
                  value={form.watch('limit')}
                  onChange={(e) => {
                    const value = e.target.value;
                    form.setValue('limit', value);
                    setSearchParams((prev) => ({
                      ...prev,
                      limit: value,
                    }));
                  }}
                >
                  <option value="4">4</option>
                  <option value="8">8</option>
                  <option value="12">12</option>
                  <option value="16">16</option>
                </select>
              </div>
              <div className="frm_row ms-50px">
                <label
                  htmlFor=""
                  className="form-label frm_label w-fit me-20px"
                >
                  페이지
                </label>
                <select
                  className="form-select w-80px"
                  value={form.watch('pageNo')}
                  onChange={(e) => {
                    const value = e.target.value;
                    form.setValue('pageNo', value);
                    setSearchParams((prev) => ({
                      ...prev,
                      pageNo: value,
                    }));
                  }}
                >
                  {pageOptions.map((page) => (
                    <option key={page} value={page}>
                      {page}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div className="myaccordion_content light">
            <div className="d-flex flex-row gap-20px">
              <div className="charts_bg_wrap">
                <StatsChart3
                  chartData={centerCompareData?.list ?? []}
                  isLoading={centerCompareLoading || centerCompareFetching}
                />
              </div>
              <div className="charts_bg_wrap">
                <StatsChart4
                  chartData={centerCompareData?.list ?? []}
                  isLoading={centerCompareLoading || centerCompareFetching}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="myaccordion active">
          <div className="myaccordion_header">
            <h3 className="card_heading">
              센터별 비용 구조 상세
              <span className="sub_point">6개월 평균</span>
            </h3>
          </div>
          <div className="myaccordion_content light">
            {centerDetailBusy ? (
              <div
                className="d-flex align-items-center justify-content-center color-60"
                style={{ minHeight: 200 }}
              >
                데이터를 불러오는 중입니다.
              </div>
            ) : centerDetails.length === 0 ? (
              <div
                className="d-flex align-items-center justify-content-center color-60"
                style={{ minHeight: 200 }}
              >
                조회 결과가 없습니다.
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: 20,
                }}
              >
                {centerDetails.map((row) => (
                  <div className="charts_bg_wrap pd-30" key={row.franchiseId}>
                    <StatsChart5 item={row} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </TabContent>
    </>
  );
};

export default Tab2;
