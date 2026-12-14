import { TabContent } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import { useEffect } from 'react';
import {
  defaultGetNewStatisticsChartProfitAnalysisApiForm,
  GetNewStatisticsChartProfitAnalysisApiForm,
} from '../../../../auto_interfaces/신규통계컨트롤러';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import TabFilter from '../tab1/features/TabFilter';
import Filter from './features/Filter';
import Dashboard from './features/Dashboard';
import { useGetNewStatisticsChartProfitAnalysis } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsChartProfitAnalysis';
import FirstChart from './features/FirstChart';
import SecondChart from './features/SecondChart';
import ThirdChart from './features/ThirdChart';

const Tab6 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetNewStatisticsChartProfitAnalysisApiForm,
    [],
    false,
    true,
  );
  const form = useForm<GetNewStatisticsChartProfitAnalysisApiForm>({
    defaultValues: searchParams,
  });

  const { data: getNewStatisticsChartProfitAnalysis } =
    useGetNewStatisticsChartProfitAnalysis(searchParams);

  // URL 쿼리(searchParams)가 바뀌면 폼도 동기화하여 뒤로가기 시 검색 조건 복원
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const onSubmit = (data: GetNewStatisticsChartProfitAnalysisApiForm) => {
    searchParamsNavigation(
      'statistics/new-statistics/tab6',
      { ...data },
      false,
    );
  };

  return (
    <>
      <TabFilter string={'tab6'} />
      <FormProvider {...form}>
        <Filter onSubmit={onSubmit} />
        <TabContent>
          <Dashboard
            getNewStatisticsChartProfitAnalysis={
              getNewStatisticsChartProfitAnalysis
            }
          />
          <FirstChart
            getNewStatisticsChartProfitAnalysis={
              getNewStatisticsChartProfitAnalysis
            }
          />
          <SecondChart
            getNewStatisticsChartProfitAnalysis={
              getNewStatisticsChartProfitAnalysis
            }
          />
          <ThirdChart
            getNewStatisticsChartProfitAnalysis={
              getNewStatisticsChartProfitAnalysis
            }
          />
        </TabContent>
      </FormProvider>
    </>
  );
};

export default Tab6;
