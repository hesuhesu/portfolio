/**
 * @file 판단로그 목록 메인
 * @description URL 쿼리 필터 · 전체 업체 목록 API · 정렬·페이지네이션
 * @apis GET /api/specials/decision-logs
 */
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { MotionExclude, MotionPage } from '../../../../common/animation-kit';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { toSearchField } from '../../../../common/utils/searchField';
import { useGetSpecialsDecisionLogs } from '../../../../hooks/판단로그/useGetSpecialsDecisionLogs';
import type { GetSpecialsDecisionLogsApiForm } from '../../../../interfaces/판단로그';
import {
  buildDefaultSearchParams,
  normalizeListResult,
} from '../utils/decisionLogUtils';
import Filter from './features/Filter';
import List from './features/List';
import TabSelect from './features/TabSelect';

const defaultSearchParams = buildDefaultSearchParams();

const Main = () => {
  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultSearchParams);

  const form = useForm<GetSpecialsDecisionLogsApiForm>({
    defaultValues: searchParams,
  });

  // URL query 변경 시 필터 폼 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const { data: rawList, isFetched } = useGetSpecialsDecisionLogs(searchParams);

  const listData = normalizeListResult(rawList);

  const onFilterSubmit = (data: GetSpecialsDecisionLogsApiForm) => {
    searchParamsNavigation(
      'significant/judgment-log',
      { ...searchParams, ...data, page: '1' },
      false,
    );
  };

  /** 필터 초기화 — 기간 프리셋(1개월)·검색어를 기본값으로 복원 */
  const onFilterReset = () => {
    searchParamsNavigation(
      'significant/judgment-log',
      buildDefaultSearchParams(),
      false,
    );
  };

  const onSortChange = (sortBy: string, sortDirection: string) => {
    searchParamsNavigation(
      'significant/judgment-log',
      { ...searchParams, sortBy, sortDirection, page: '1' },
      false,
    );
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    const searchField = toSearchField(filters);
    searchParamsNavigation(
      'significant/judgment-log',
      { ...searchParams, searchField, page: '1' },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>특이사항</h3>
          <TabSelect />
        </MotionExclude>

        <Filter
          onSubmit={onFilterSubmit}
          onReset={onFilterReset}
          searchParams={searchParams}
        />

        <List
          listData={listData}
          searchParams={searchParams}
          isFetched={isFetched}
          onSortChange={onSortChange}
          onColumnFiltersChange={onColumnFiltersChange}
        />
      </MotionPage>
    </FormProvider>
  );
};

export default Main;
