/**
 * @file 메인 대시보드 진행중인 업무 페이지 hook
 * @description 필터·탭·정렬 state 조립 → useGetDashboardWorks
 * @apis GET /api/dashboard/works
 */
import { useMemo, useState } from 'react';
import { toSearchField } from '../../../../common/utils/searchField';
import { useGetDashboardWorks } from '../../../../hooks/대시보드/useGetDashboardWorks';
import type { GetDashboardWorksApiForm } from '../../../../interfaces/대시보드';
import {
  buildDashboardWorksApiParams,
  buildDefaultDashboardWorksParams,
  type DashboardWorksListTab,
} from './dashboardWorksUtils';

const buildTabCountParams = (
  form: GetDashboardWorksApiForm,
  tab: DashboardWorksListTab,
) => ({
  ...buildDashboardWorksApiParams(form, tab),
  page: '1',
  size: '1',
});

export const useDashboardWorksPage = () => {
  const [activeTab, setActiveTab] =
    useState<DashboardWorksListTab>('tab1');
  const [queryParams, setQueryParams] = useState<GetDashboardWorksApiForm>(
    buildDefaultDashboardWorksParams,
  );

  const listApiParams = useMemo(
    () => buildDashboardWorksApiParams(queryParams, activeTab),
    [queryParams, activeTab],
  );

  const { data: worksData, isFetched } = useGetDashboardWorks(listApiParams);

  const allTabParams = useMemo(
    () => buildTabCountParams(queryParams, 'tab1'),
    [queryParams],
  );
  const emergencyTabParams = useMemo(
    () => buildTabCountParams(queryParams, 'tab2'),
    [queryParams],
  );
  const normalTabParams = useMemo(
    () => buildTabCountParams(queryParams, 'tab3'),
    [queryParams],
  );

  const { data: allTabData, isFetched: isAllTabFetched } =
    useGetDashboardWorks(allTabParams);
  const { data: emergencyTabData, isFetched: isEmergencyTabFetched } =
    useGetDashboardWorks(emergencyTabParams);
  const { data: normalTabData, isFetched: isNormalTabFetched } =
    useGetDashboardWorks(normalTabParams);

  const onFilterSubmit = (data: GetDashboardWorksApiForm) => {
    setQueryParams((prev) => ({
      ...prev,
      ...data,
      page: '1',
    }));
  };

  /** 필터 초기화 — 등급·승인상태·긴급여부·기간·B/L 기본값 복원 */
  const onFilterReset = () => {
    setQueryParams(buildDefaultDashboardWorksParams());
  };

  const onSortChange = (sortBy: string, sortDirection: string) => {
    setQueryParams((prev) => ({
      ...prev,
      sortBy,
      sortDirection,
      page: '1',
    }));
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    const searchField = toSearchField(filters);
    setQueryParams((prev) => ({
      ...prev,
      searchField,
      page: '1',
    }));
  };

  const onTabChange = (tab: DashboardWorksListTab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
  };

  return {
    activeTab,
    onTabChange,
    queryParams,
    onFilterSubmit,
    onFilterReset,
    onSortChange,
    onColumnFiltersChange,
    worksData,
    isFetched,
    tabCounts: {
      all: allTabData?.totalCount ?? 0,
      emergency: emergencyTabData?.totalCount ?? 0,
      normal: normalTabData?.totalCount ?? 0,
      isAllTabFetched,
      isEmergencyTabFetched,
      isNormalTabFetched,
    },
  };
};
