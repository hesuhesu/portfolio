import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { TabContent } from 'react-bootstrap';
import StatsChartTab31 from '../../../../common/component/chart/StatsChartTab31';
import StatsChartTab32 from '../../../../common/component/chart/StatsChartTab32';
import { useGetNewStatisticsChartAdMonthlyTrend } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartAdMonthlyTrend';
import { useGetNewStatisticsChartAdPlatformTotal } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartAdPlatformTotal';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import TabFilter from '../tab1/features/TabFilter';

type Tab3SearchParams = {
  startAt: string;
  endAt: string;
};

const defaultTab3SearchParams: Tab3SearchParams = {
  startAt: dayjs().subtract(5, 'month').startOf('month').format('YYYY-MM'),
  endAt: dayjs().endOf('month').format('YYYY-MM'),
};

const toYearMonth = (value: string) =>
  value ? dayjs(value).format('YYYY-MM') : '';

const Tab3 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultTab3SearchParams,
    [],
    false,
    true,
  );
  const form = useForm<Tab3SearchParams>({
    defaultValues: {
      startAt: searchParams.startAt || defaultTab3SearchParams.startAt,
      endAt: searchParams.endAt || defaultTab3SearchParams.endAt,
    },
  });
  // 조회 파라미터는 검색 버튼 클릭 시점에 확정한다.
  const [queryDate, setQueryDate] = useState<Tab3SearchParams>({
    ...defaultTab3SearchParams,
    ...searchParams,
  });

  useEffect(() => {
    if (!searchParams.startAt || !searchParams.endAt) {
      return;
    }
    form.setValue('startAt', searchParams.startAt);
    form.setValue('endAt', searchParams.endAt);
    setQueryDate({
      startAt: searchParams.startAt,
      endAt: searchParams.endAt,
    });
  }, [form, searchParams.endAt, searchParams.startAt]);

  const { data: adPlatformTotalData, isLoading: adPlatformTotalLoading } =
    useGetNewStatisticsChartAdPlatformTotal(queryDate);
  const { data: adMonthlyTrendData, isLoading: adMonthlyTrendLoading } =
    useGetNewStatisticsChartAdMonthlyTrend(queryDate);

  return (
    <>
      <TabFilter string={'tab3'} />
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
                  onChange={(value) => {
                    const nextStartAt = toYearMonth(value);
                    form.setValue('startAt', nextStartAt);
                  }}
                  onChangeEnd={(value) => {
                    const nextEndAt = toYearMonth(value);
                    form.setValue('endAt', nextEndAt);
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
                'statistics/new-statistics/tab3',
                {
                  ...searchParams,
                  startAt: form.getValues('startAt'),
                  endAt: form.getValues('endAt'),
                },
                false,
              );
              setQueryDate({
                startAt: form.getValues('startAt'),
                endAt: form.getValues('endAt'),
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
            <h3 className="card_heading">광고 채널별 총 지출</h3>
            <div className="myaccordion_toolbar">
              <span className="f-12 color-70 f-regular">단위 만원</span>
            </div>
          </div>
          <div className="myaccordion_content light">
            <div className="charts_bg_wrap">
              <StatsChartTab31
                chartData={adPlatformTotalData ?? []}
                isLoading={adPlatformTotalLoading}
              />
            </div>
          </div>
        </div>
        <div className="myaccordion active">
          <div className="myaccordion_header">
            <h3 className="card_heading">월별 광고비 추이</h3>
            <div className="myaccordion_toolbar">
              <span className="f-12 color-70 f-regular">단위 만원</span>
            </div>
          </div>
          <div className="myaccordion_content light">
            <div className="charts_bg_wrap">
              <StatsChartTab32
                chartData={adMonthlyTrendData ?? []}
                isLoading={adMonthlyTrendLoading}
              />
            </div>
          </div>
        </div>
      </TabContent>
    </>
  );
};

export default Tab3;
