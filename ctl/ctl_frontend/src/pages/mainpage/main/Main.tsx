/**
 * @file 메인 대시보드
 * @description 요약 통계 · 진행중인 업무 목록 API 연동
 * @apis GET /api/dashboard/summary, GET /api/dashboard/works
 */
import { FormProvider, useForm } from 'react-hook-form';
import type { GetDashboardWorksApiForm } from '../../../interfaces/대시보드';
import Filter from './features/Filter';
import List from './features/List';
import Statistics from './features/Statistics';
import TabSelect from './features/TabSelect';
import TooltipComponent from './features/TooltipComponent';
import { buildDefaultDashboardWorksParams } from './hooks/dashboardWorksUtils';
import { useDashboardWorksPage } from './hooks/useDashboardWorksPage';

const Main = () => {
  const {
    activeTab,
    onTabChange,
    queryParams,
    onFilterSubmit,
    onFilterReset,
    onSortChange,
    onColumnFiltersChange,
    worksData,
    isFetched,
    tabCounts,
  } = useDashboardWorksPage();

  const form = useForm<GetDashboardWorksApiForm>({
    defaultValues: buildDefaultDashboardWorksParams(),
  });

  /** 초기화 시 폼 값도 기본값으로 맞춤 */
  const handleFilterReset = () => {
    form.reset(buildDefaultDashboardWorksParams());
    onFilterReset();
  };

  return (
    <>
      {/* <TooltipComponent /> */}
      <Statistics />
      <FormProvider {...form}>
        <Filter onSubmit={onFilterSubmit} onReset={handleFilterReset} />
      </FormProvider>
      <TabSelect
        activeTab={activeTab}
        onTabChange={onTabChange}
        tabCounts={tabCounts}
      />
      <List
        worksData={worksData}
        isFetched={isFetched}
        sortBy={queryParams.sortBy}
        sortDirection={queryParams.sortDirection}
        searchField={queryParams.searchField}
        onSortChange={onSortChange}
        onColumnFiltersChange={onColumnFiltersChange}
      />
    </>
  );
};

export default Main;
