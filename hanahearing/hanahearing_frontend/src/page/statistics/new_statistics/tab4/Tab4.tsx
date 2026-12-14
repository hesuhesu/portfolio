import { TabContent } from 'react-bootstrap';
import TabFilter from '../tab1/features/TabFilter';
import Filter from './features/Filter';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetNewStatisticsCommonApiForm,
  GetNewStatisticsCommonApiForm,
} from '../../../../auto_interfaces/신규통계컨트롤러';
import { FormProvider, useForm } from 'react-hook-form';
import { useGetNewStatisticsChartHqRevenue } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartHqRevenue';
import { useGetNewStatisticsHqProfit } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsHqProfit';
import { useGetNewStatisticsHqMonitoring } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsHqMonitoring';
import FirstChart from './features/FirstChart';
import SecondList from './features/SecondList';
import ThirdList from './features/ThirdList';
import { useEffect } from 'react';

const Tab4 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetNewStatisticsCommonApiForm,
    [],
    false,
    true,
  );

  const { profitSort, monitoringSort, ...baseParams } = searchParams; // ← monitoringSort 추가

  const form = useForm<GetNewStatisticsCommonApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  // 가맹점별 본사 수익 차트
  const { data: getNewStatisticsChartHqRevenue } =
    useGetNewStatisticsChartHqRevenue(baseParams);
  // 가맹점별 본사 영업이익 목록
  const { data: getNewStatisticsHqProfit } = useGetNewStatisticsHqProfit({
    ...baseParams,
    profitSort,
  }); // ← profitSort만 포함
  // 가맹점별 본사 납품 모니터링
  const { data: getNewStatisticsHqMonitoring } =
    useGetNewStatisticsHqMonitoring({ ...baseParams, monitoringSort }); // ← monitoringSort만 포함

  const onSubmit = (data: GetNewStatisticsCommonApiForm) => {
    searchParamsNavigation('statistics/new-statistics/tab4', data, false);
  };

  const handleProfitSort = (profitSort: string) => {
    const currentProfitSort = searchParams.profitSort;
    let param = '';

    if (currentProfitSort === profitSort + 'a') {
      param = profitSort + 'd';
    } else {
      param = profitSort + 'a';
    }

    searchParamsNavigation(
      'statistics/new-statistics/tab4',
      { ...searchParams, profitSort: param },
      false,
    );
  };

  const handleMonitoringSort = (monitoringSort: string) => {
    const currentMonitoringSort = searchParams.monitoringSort;
    let param = '';

    if (currentMonitoringSort === monitoringSort + 'a') {
      param = monitoringSort + 'd';
    } else {
      param = monitoringSort + 'a';
    }

    searchParamsNavigation(
      'statistics/new-statistics/tab4',
      { ...searchParams, monitoringSort: param },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      <TabFilter string={'tab4'} />
      <Filter onSubmit={onSubmit} />
      <TabContent>
        <FirstChart
          getNewStatisticsChartHqRevenue={getNewStatisticsChartHqRevenue}
        />
        <SecondList
          getNewStatisticsHqProfit={getNewStatisticsHqProfit}
          handleProfitSort={handleProfitSort}
        />
        <ThirdList
          getNewStatisticsHqMonitoring={getNewStatisticsHqMonitoring}
          handleMonitoringSort={handleMonitoringSort}
        />
      </TabContent>
    </FormProvider>
  );
};

export default Tab4;
